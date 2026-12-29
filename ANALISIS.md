# Analisis rea.tools-style: postq.dev/tools → PQCku.id (30 Des 2026)

Catatan: REA v64 terpasang files-only (SKILL.md); installer/MCP rea-agents TIDAK dijalankan tanpa izin eksplisit.
Analisis dilakukan dari perilaku publik yang teramati (observed), bukan menyalin kode/aset.

## Teramati di postq.dev/tools
6 tools gratis tanpa akun: (1) Post-Quantum Domain Scanner — handshake TLS nyata + laporan shareable;
(2) Certificate Quantum Risk Checker — leaf cert: kunci publik, tanda tangan, issuer, expiry;
(3) JWT Quantum Risk Checker — header-only, di browser, disclaimer HMAC vs Shor;
(4) RSA/ECDSA Risk Reference — tabel algoritma → migrasi ML-KEM/ML-DSA/SLH-DSA;
(5) PQC Readiness Score Explained — 0–100, 4 indikator, label PQ/hybrid/low/medium/high/critical;
(6) Cryptographic Inventory Template — CSV 15 kolom.
Funnel: tools gratis → inventaris otomatis cloud/K8s/CI-CD (produk berbayar).

## Celah / peluang diferensiasi PQCku.id
- Bahasa Indonesia penuh (pasar lokal belum dilayani tools PQC berbahasa ID).
- Scanner + sertifikat digabung skor transparan dengan komponen & bobot terbuka.
- Kalkulator simulasi skor untuk perencanaan (bukan hanya penjelasan).
- Inventaris interaktif: tambah aset di halaman + ekspor CSV (bukan hanya unduh template).
- Peringatan etika pindai (domain sendiri/berizin) dan HNDL eksplisit.
- Belum ada: laporan shareable tersimpan, pemindaian massal, integrasi cloud/K8s — kandidat fase 2.

## Keputusan bangun
Kode/teks/desain orisinal, emerald/gold premium, satu halaman + serverless TLS scanner SSRF-guarded.

## Domain pqcku.id (PANDI, 30 Des 2026 03:35 WIB)
Hasil resmi pandi.id/search-domain: "pqcku.id — Tersedia". Tidak dibeli/checkout.
Harga registrar tidak tampil di PANDI tanpa login; acuan cek 29 Des: DomaiNesia .id Rp219rb thn pertama / Rp249rb perpanjangan (di luar PPN 11%), indikatif untuk ekstensi .id.
UX postq terkonfirmasi visual: grid 3x2 kartu gelap di latar terang, judul kartu kontras rendah — PQCku.id memakai kontras tinggi emerald/gold.

## Perkaya rea: 5 tools tambahan (30 Des 2026)
- quantumsecuritydefence blockchain scanner: kuesioner 8 soal/6 dimensi berbobot (chain 20, governance 15, sensitivitas 20, HNDL 15, kompleksitas 20, key mgmt 10), browser-only, acuan CNSA 2.0. → Tool 09 Paparan Blockchain (rumusan & opsi orisinal).
- greenhatsec readiness assessment: bukan scanner; skor kesiapan + paparan HNDL + celah prioritas + rencana 30/60/90, ekspor CSV/PDF, jawaban di browser. → Tool 07 Asesmen Organisasi + ekspor CSV.
- certkit PQC TLS checker: multi-handshake per grup ML-KEM (X25519MLKEM768/SecP256r1MLKEM768/SecP384r1MLKEM1024/ML-KEM-768), handshake mirip Chrome, paparan TLS1.2, forward secrecy RSA statis, legacy TLS, sertifikat, AES-256; limit 10/jam; panduan config OpenSSL/nginx/Apache/HAProxy/Go/Caddy/CDN; batasan CBOM/SSH/IPsec/code-signing. → panduan hybrid + batasan scanner eksplisit di PQCku.id; multi-handshake = fase 2.
- btq readiness scanner: HTTPS 443 + SSH 22, s.d. 12 nama publik, pasif, hasil tidak disimpan, grade, key exchange 60/100 poin, mandate map deadline 2026-2035, planner Mosca 2 soal (umur rahasia vs waktu upgrade, acuan NIST IR 8547). → Tool 08 Kalkulator HNDL/Mosca; SSH/multi-domain/mandate map = fase 2.
- digicert pqc-checker: scan domain dukungan ML-KEM key exchange, edukasi HNDL, funnel ke produk sertifikat. → pembeda PQCku.id: skor transparan + asesmen + inventaris, bukan funnel CA.
Semua analisis dari halaman publik; tidak ada kode/aset/teks disalin, tidak ada data sensitif disubmit.

## Perkaya rea batch 2 (30 Des 2026)
- Palo Alto NIST checklist (gated download/sales): 8 kategori self-assessment. → Tool 10 Checklist Kesiapan NIST interaktif tanpa gate.
- QRAMM open-source: CryptoScan (kode/config/deps, SARIF, CBOM), TLS Analyzer (CNSA 2.0, bulk, HTML report), CryptoDeps (Go/npm/Python/Maven), PQC-Bench rekomendasi, QBOM. → Tool 11 Pindai Kode di browser + ekspor CBOM; scanner codebase/CI penuh fase 2.
- quantakrypto tools + repo pqc-tools (Apache-2.0, zero-dep): qScan 14 bahasa, qProbe TLS/SSH ownership-gated, Sieve conformance, GitHub Action CI gate, MCP agent, browser tools (BTC address, crypto-agility.json validator, keygen, encrypt/sign). → Tool 12 Validator Manifest; CI gate/MCP/conformance/BTC = fase 2 (tidak menyalin kode Apache mereka; implementasi orisinal).
- SOCRadar checker: discovery web/mail/VPN/SSH dari DNS/CT, handshake hybrid, skor risiko 5 dimensi berbobot (HNDL 40%), rencana 30/90/365, PDF via email domain, CDN edge dipisah dari origin, daftar tak-terverifikasi. → dimensi & kejujuran batasan diadopsi ke asesmen; discovery multi-layanan fase 2.
- Black Kite checker: discovery s.d. 100 subdomain paralel, 8 grup ML-KEM TLS1.3, % permukaan quantum-safe, referensi keluarga/standar/grup. → Tool 13 Scanner Multi-Domain (maks 12, % siap); 8 grup & 100 subdomain fase 2.

## CBOM (30 Des 2026)
- IBM-Labs/CBOM (Apache-2.0): model objek aset kripto ekstensi CycloneDX, di-upstream ke CycloneDX 1.6 (2024). cryptoProperties assetTypes: algorithm/certificate/relatedCryptoMaterial/protocol; classicalSecurityLevel, nistQuantumSecurityLevel 0-6, OID, confidenceLevels, dependencyType uses/implements.
- cbomkit/cbomkit (Apache-2.0, CLI 3.x beta): scan code (Java/Python/C#, custom Go/C/C++ via Sonar Cryptography), dir, container image; sertifikat/kunci/OpenSSL settings; kredensial tanpa nilai; relasi aset; eval policy CEL di CI, exit code 3 bila pelanggaran. Installer TIDAK dijalankan.
- → Tool 14 CBOM Viewer & Policy Checker di browser + ekspor ringkasan CSV; ekspor CBOM dari Pindai Kode ditingkatkan ke cryptoProperties + nistQuantumSecurityLevel.

## CARS (30 Des 2026)
- PQBlocks/crypto-agility (Apache-2.0, Python): CARS 5 dimensi w=[0.20,0.25,0.25,0.15,0.15] (inventaris, kepatuhan algoritma grade A-F, decoupling AST, toolchain, governance), tier Critical<=30/At-Risk<=55/Transitional<=75/Advanced<=90/Ready>90, CI gate min-cars default 56, grade-F fail, regression firewall diff (MD5/SHA-1/RSA-1024), SARIF 2.1.0, profil cloud-enterprise/embedded-iot, d1 scenario/empirical, check-staged private key. Model dirujuk Costa IACR ePrint 2026/1467.
- → Tool 15 Skor CARS & CI Gate: kalkulator 5 dimensi + tier + ambang gate + firewall regresi diff di browser. Implementasi orisinal, bukan port kode mereka.

## quantakrypto/crypto-agility + qscan-integration (30 Des 2026)
- Manifest well-known /.well-known/crypto-agility.json v3 (proposal, draft individu IETF -03 29 Des 2026, tanpa endorsement): lacak key exchange/authentication/signatures terpisah, endpoint+target+evidence per perubahan, verifier offline blocked/needs-review/invalid/no-findings, assurance unverified.
- qScan adapter: scan repo v1 -> manifest v3 offline, purpose:source, temuan RSA inferred, hybrid declared (null=unknown), SHA-256 binding berkas asli, expiry UTC, skor/tanggal policy lama tetap di sumber; scan repo tak membuktikan negosiasi live/klien terdeploy.
- → Tool 12 ditingkatkan: validator + generator crypto-agility.json (posture 3 jalur, expiry, assurance unverified) + panduan impor scan.

## kpqc-cryptocraft + Ecosteer CRAG (30 Des 2026)
- kpqc TLS Quantum Vulnerability Analyzer (C, Windows Npcap/Linux libpcap): packet inspection live/PCAP, SNI filter, hybrid PQC detection, kelas H/M/L, sertifikat T (renew <=90 hari)/F, laporan CSV, tabel codepoint grup/tanda tangan/cipher suite. Binary/installer TIDAK dijalankan.
- Ecosteer CRAG (MIT, C): runtime loading/coexistence/replacement/rotation provider via vtable ABI berversi, kelas provider simetris/AEAD/asimetris/KEM ML-KEM, state shareable/private/ciphertext/shared-secret terpisah, rotate/serialize/compare/reset/destroy. Framework bukan implementasi algoritma, tanpa jaminan keamanan provider.
- quantakrypto/crypto-agility: sudah dianalisis & dimasukkan batch sebelumnya (manifest well-known v3 + qScan adapter).
- → Tool 16 Referensi Grup TLS & Cipher Suite (codepoint, kelas H/M/L) + panduan crypto-agility runtime.

## mcp-gateway + CryptoBridge + pqc-observatory (30 Des 2026)
- quantakrypto/mcp-gateway (Apache-2.0): gateway MCP hosted OAuth 2.1/PKCE, token 30 hari, discovery RFC8414/9728, allowlist HTTP-safe (advisory+content analysis), withheld filesystem/probe tools untuk lokal, HTTPS wajib, token hash.
- MxSGameJPS/cryptobridge (Apache-2.0, Research Preview): discovery JS/TS/Node, Guardian policy berversi exit 1 blokir/2 inconclusive/3 error, CBOM CycloneDX 1.6 JSON/XML, runtime native signature/KEM, migration worklist tanpa otoritas eksekusi, MCP lokal read-only workspace grants, batasan bukti eksplisit.
- quantakrypto/pqc-observatory (Apache-2.0): pengukuran harian panel host (termasuk 200+ portal pemerintah), hybrid dipilih dalam negosiasi normal, probing restrained 2-3 handshake sekuensial opt-out, null semantics, rollup counts+denominators, signed observation ML-DSA-65 JWS.
- → Tiga seksi panduan di PQCku.id: MCP aman, policy guardian & bukti, observatorium jujur.

## hybrid-kem-combiner (30 Des 2026)
- quantakrypto/hybrid-kem-combiner (Apache/MIT, Rust+TS): UniversalCombiner NIST SP 800-227/CFRG draft-irtf-cfrg-hybrid-kems, KDF(ss,ct,ek,label), combiner naif KDF(K1,K2) tak mempertahankan IND-CCA, suite MLKEM768-P256/X25519(X-Wing)/MLKEM1024-P384 ber-test-vector CFRG vs MLKEM1024-X25519 proyek sendiri tanpa vektor eksternal, C2PRI/CG framework SHAKE256+SHA3-256, zeroization.
- → Seksi panduan hybrid KEM combiner di PQCku.id.

## Organisasi cbomkit (30 Des 2026)
Repo populer: cbomkit (Java, toolset CBOM), sonar-cryptography (plugin SonarQube), cbomkit-theia (Go, container/direktori), cbomkit-action (GitHub Action). → Peta ekosistem ditambahkan ke seksi CBOM PQCku.id.

## topics/cbom-tool + awesome-cbom (30 Des 2026)
- 12 repo topik cbom-tool: cbomkit family, sbomify trust center, SK3W3R Rust scanner PKIX, inventaris Windows/IIS PowerShell, discovery wire-level MLKEM768+CBOM/PDF, GitHub Actions CBOM+SARIF, readiness evidence-based, verifikasi negosiasi PQC.
- awesome-cbom: kurasi standar (CycloneDX ECMA-424, OWASP guide, FIPS, IR8547), discovery, migrasi, crypto-agility, regulasi, riset, platform komersial, komunitas.
- → Seksi Direktori ekosistem CBOM & PQC di PQCku.id.

## snyk/agentic-cbom-toolkit (30 Des 2026)
- Skills/tools coding agent: CBOM runtime-reachable dari container image, trace call site, probe runtime terisolasi, supply chain penuh (deps, TLS lib embedded, toolchain, static crypto), viewer skenario kompromi (kuantum/CVE/CNSA 2.0, fallback vs no alternative), bukti per node reachable/conditional/unreachable, eval ground-truth menunjukkan model lemah melewatkan detail.
- → Seksi CBOM runtime-reachable & skenario kompromi di PQCku.id.
