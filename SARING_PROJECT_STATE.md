# SARING | Checkpoint publicux1

- Project ID: SARING
- Candidate: 1.0.0-rc13-design2.7-manualai1-bilingual1-publicux1
- Baseline kandidat: 1.0.0-rc13-design2.7-manualai1-bilingual1
- Baseline paket kumulatif: 1.0.0-rc13-design2.7-i18n4
- Status: CANDIDATE, staging only
- Scope: penyederhanaan beranda dan navigasi masyarakat, urutan isian label sebelum AI opsional, padanan ID/EN untuk teks baru.
- Non-goals: perubahan perhitungan, data, mode tenaga kesehatan, OCR/API, migrasi catatan, publikasi produksi.

## Kriteria dan bukti

| ID | Kriteria | Bukti | Status |
| --- | --- | --- | --- |
| UX-01 | Beranda masyarakat mengutamakan Periksa label, lalu Hitung dan Catat | Inspeksi source kandidat | STATIC |
| UX-02 | Empat menu lain tetap dapat diakses | Inspeksi route dan disclosure | STATIC |
| UX-03 | Isian label tampil sebelum AI mandiri opsional, konfirmasi tetap wajib | Inspeksi DOM assembly dan event lama | STATIC |
| UX-04 | Mode tenaga kesehatan tetap menggunakan layout lama | Branch isPro dalam source | STATIC |
| UX-05 | Teks baru memiliki padanan bahasa Inggris | Unit translate pada kandidat | PASS |
| UX-06 | Browser mobile/desktop, navigasi, isi label, hitung, simpan, reload PWA | Chromium lokal tidak dapat diluncurkan | NOT_RUN |
| UX-07 | Keberhasilan pengguna menemukan tugas tanpa kebingungan | Belum ada uji pengguna | NOT_RUN |

## Pengujian

- Node syntax untuk app.js dan i18n.js: PASS.
- Suite unit/static kandidat: 554/571 PASS, 17 FAIL sama dengan baseline bilingual1 (12 ekspektasi alur OCR yang sudah dihentikan dan 5 pemeriksaan manifest/panduan lama). Tidak ada kegagalan baru setelah pembaruan ekspektasi versi PWA.
- Browser lokal: NOT_RUN. Wrapper Chromium mengarah ke binary yang tidak tersedia. Tidak ada deploy.

## Perubahan, risiko, rollback

Berkas berubah relatif kandidat bilingual1: app.js, style.css, i18n.js, core.js, index.html, sw.js, package.json, manifest.webmanifest, tests/i18n-preview.test.js, dokumentasi. Menu dan data dasar tetap ada. Risiko utama adalah interaksi tampilan disclosure, focus, dan service worker di perangkat nyata belum diverifikasi. Terapkan hanya pada salinan i18n4 yang hash-nya cocok; rollback dengan memulihkan basis dan cache.

## Checkpoint berikutnya

Uji tugas label, masakan, dan catatan pada ponsel dan desktop dalam ID/EN, termasuk perubahan mode, tautan menu tambahan, penggunaan AI opsional, serta PWA offline. Catat jumlah peserta dan keberhasilan tugas sebelum menyatakan UI lebih mudah secara terukur.
