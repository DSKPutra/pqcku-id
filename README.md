# PQCku.id

Tools gratis berbahasa Indonesia untuk memeriksa kesiapan **post-quantum cryptography (PQC)**:

1. **Scanner Domain PQC** — handshake TLS nyata (serverless `api/scan.js`, SSRF-guarded) + skor kesiapan 0–100
2. **Cek Sertifikat** — kunci publik, penerbit, masa berlaku sertifikat leaf
3. **Cek Risiko JWT** — analisis header sepenuhnya di browser
4. **Referensi Algoritma** — risiko kuantum & target migrasi (ML-KEM/ML-DSA/SLH-DSA, FIPS 203–205)
5. **Skor Kesiapan** — penjelasan + kalkulator simulasi
6. **Template Inventaris Kriptografi** — unduh/ekspor CSV
7. **Asesmen Kesiapan Organisasi** — skor, paparan HNDL, celah prioritas, rencana 30/60/90 + ekspor CSV
8. **Kalkulator HNDL (Mosca)** — urgensi dari umur data + waktu migrasi vs horizon kuantum
9. **Paparan Kuantum Blockchain** — skor 6 dimensi berbobot

10. **Checklist Kesiapan NIST** — 8 kategori interaktif
11. **Pindai Kode & Konfigurasi** — deteksi pola di browser + ekspor CBOM JSON
12. **Validator Manifest Crypto-Agility**
13. **Scanner Multi-Domain** — s.d. 12 domain, % permukaan lebih siap

14. **CBOM Viewer & Policy Checker** — statistik aset CycloneDX CBOM, level kuantum NIST, pelanggaran kebijakan, ekspor CSV

15. **Skor CARS & CI Gate** — 5 dimensi crypto-agility, tier, ambang gate, firewall regresi diff

16. **Referensi Grup TLS & Cipher Suite** — codepoint + kelas H/M/L

Plus panduan cepat mengaktifkan hybrid `X25519MLKEM768` (nginx/Apache/HAProxy).

Terinspirasi fungsi dari kategori tools PQC publik; kode, teks, dan desain orisinal PQCku.id (emerald/gold).
Pindai hanya domain yang kamu kelola atau berizin kamu periksa. Skor adalah indikator kesiapan migrasi, bukan jaminan keamanan.

© 2026 Dea Saka Kurnia Putra. Dilarang menyalin, mendistribusikan, memodifikasi, atau merekayasa balik tanpa izin tertulis.
