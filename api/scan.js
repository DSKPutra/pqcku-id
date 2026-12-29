// PQCku.id — TLS scanner (Vercel serverless, Node.js)
// Handshake TLS nyata ke domain publik port 443. SSRF guard: tolak IP privat/reserved.
const tls = require('tls');
const dns = require('dns').promises;
const net = require('net');

function isPrivateIP(ip) {
  if (net.isIPv4(ip)) {
    const p = ip.split('.').map(Number);
    return p[0] === 10 || p[0] === 127 || p[0] === 0 ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) ||
      (p[0] === 169 && p[1] === 254) ||
      (p[0] === 100 && p[1] >= 64 && p[1] <= 127) ||
      p[0] >= 224;
  }
  const v = ip.toLowerCase();
  return v === '::1' || v.startsWith('fe80') || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('::ffff:127') || v.startsWith('::ffff:10.') || v.startsWith('::ffff:192.168');
}

function cleanDomain(raw) {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').split('/')[0].split(':')[0].replace(/\.$/, '');
  if (!/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d)) return null;
  if (d.endsWith('.local') || d.endsWith('.internal') || d === 'localhost') return null;
  return d;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const domain = cleanDomain((req.query && req.query.domain) || '');
  if (!domain) return res.status(400).json({ error: 'Domain tidak valid. Contoh: example.com' });

  try {
    const addrs = await dns.lookup(domain, { all: true });
    if (!addrs.length || addrs.some(a => isPrivateIP(a.address))) {
      return res.status(400).json({ error: 'Domain mengarah ke alamat non-publik; pemindaian ditolak.' });
    }
  } catch {
    return res.status(400).json({ error: 'Domain tidak dapat diresolusi (DNS gagal).' });
  }

  const result = await new Promise(resolve => {
    const socket = tls.connect({
      host: domain, port: 443, servername: domain,
      rejectUnauthorized: false, timeout: 8000,
      ALPNProtocols: ['h2', 'http/1.1']
    }, () => {
      const cert = socket.getPeerCertificate(true) || {};
      const cipher = socket.getCipher() || {};
      const out = {
        domain,
        protocol: socket.getProtocol(),
        cipher: cipher.name || null,
        cipherVersion: cipher.version || null,
        alpn: socket.alpnProtocol || null,
        authorized: socket.authorized,
        authorizationError: socket.authorizationError ? String(socket.authorizationError) : null,
        certificate: {
          subject: cert.subject ? (cert.subject.CN || JSON.stringify(cert.subject)) : null,
          issuer: cert.issuer ? (cert.issuer.O || cert.issuer.CN || JSON.stringify(cert.issuer)) : null,
          validFrom: cert.valid_from || null,
          validTo: cert.valid_to || null,
          fingerprint256: cert.fingerprint256 || null,
          serialNumber: cert.serialNumber || null,
          // Node tidak selalu mengekspos algoritma kunci/tanda tangan secara langsung;
          // turunkan dari modulus/exponent (RSA) atau kurva (EC) bila tersedia.
          publicKeyAlgorithm: cert.modulus ? 'RSA' : (cert.asn1Curve || cert.nistCurve ? 'ECDSA (' + (cert.nistCurve || cert.asn1Curve) + ')' : 'Tidak terdeteksi dari handshake'),
          keyBits: cert.modulus ? cert.modulus.length * 4 : null,
          signatureAlgorithm: cert.sigalg || 'Tidak diekspos runtime; umumnya RSA/ECDSA klasik pada CA publik saat ini'
        },
        scannedAt: new Date().toISOString()
      };
      socket.end();
      resolve(out);
    });
    socket.on('timeout', () => { socket.destroy(); resolve({ error: 'Timeout: handshake TLS tidak selesai dalam 8 detik.' }); });
    socket.on('error', e => resolve({ error: 'Koneksi TLS gagal: ' + e.message }));
  });

  if (result.error) return res.status(502).json(result);

  // Skor kesiapan PQC (indikator, bukan jaminan keamanan)
  const findings = [];
  let tlsScore = 20;
  if (result.protocol === 'TLSv1.3') { tlsScore = 85; findings.push('TLS 1.3 ternegosiasi — fondasi modern, tetapi pertukaran kuncinya masih klasik kecuali hybrid PQC teramati.'); }
  else if (result.protocol === 'TLSv1.2') { tlsScore = 55; findings.push('TLS 1.2 ternegosiasi — pertimbangkan mengutamakan TLS 1.3.'); }
  else findings.push('Protokol lama ternegosiasi (' + result.protocol + ') — segera nonaktifkan TLS di bawah 1.2.');

  const pk = result.certificate.publicKeyAlgorithm || '';
  let keyScore = 25;
  if (/ML-DSA|SLH-DSA|dilithium|sphincs/i.test(pk)) { keyScore = 95; findings.push('Kunci publik PQC terdeteksi.'); }
  else if (/RSA/i.test(pk)) findings.push('Kunci publik sertifikat RSA — rentan kuantum (Shor). Rencanakan migrasi ke ML-DSA saat CA mendukung.');
  else if (/ECDSA/i.test(pk)) { keyScore = 30; findings.push('Kunci publik sertifikat ECDSA — rentan kuantum (Shor). Rencanakan migrasi ke ML-DSA.'); }
  else findings.push('Algoritma kunci publik tidak terdeteksi pasti dari handshake; verifikasi manual.');

  const daysLeft = result.certificate.validTo
    ? Math.floor((new Date(result.certificate.validTo) - Date.now()) / 86400000) : null;
  result.certificate.daysLeft = daysLeft;
  if (daysLeft !== null && daysLeft < 0) findings.push('Sertifikat sudah kedaluwarsa.');
  else if (daysLeft !== null && daysLeft < 30) findings.push('Sertifikat kedaluwarsa dalam ' + daysLeft + ' hari — jadwalkan rotasi.');
  if (!result.authorized) findings.push('Validasi rantai sertifikat gagal: ' + (result.authorizationError || 'tidak diketahui') + '.');

  const sigScore = /ML-DSA|SLH-DSA/i.test(result.certificate.signatureAlgorithm || '') ? 95 : 25;
  if (sigScore === 25) findings.push('Tanda tangan sertifikat diasumsikan klasik (RSA/ECDSA CA) — rentan kuantum; ini keterbatasan ekosistem CA publik saat ini.');
  const kexScore = /MLKEM|kyber/i.test(result.cipher || '') ? 90 : 35;
  if (kexScore === 35) findings.push('Pertukaran kunci hybrid PQC (mis. X25519MLKEM768) tidak teramati pada handshake ini — paparan harvest-now-decrypt-later perlu dinilai.');

  result.score = Math.round(tlsScore * 0.2 + keyScore * 0.3 + sigScore * 0.2 + kexScore * 0.3);
  result.components = { tls: tlsScore, publicKey: keyScore, signature: sigScore, keyExchange: kexScore };
  result.findings = findings;
  return res.status(200).json(result);
};
