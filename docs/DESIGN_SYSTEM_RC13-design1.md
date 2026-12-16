# SARING RC13-design1 | Design & UX foundation, batch A
2026-12-16 | Candidate staging terbatas. Baseline RC12 FULL SHA256 cb60d38d669553868c491cbdcbe896f24bf3d536cd7c8c214353b71182d87f5d.

## Design system aktual (declared, bukan computed seluruh aplikasi)
Identitas tetap Arang Oranye, Montserrat dengan fallback, logo dan semua foto tetap. Token dari stylesheet RC12 baris 189-190: dark bg #231F20, surface #353132, ink #EFEFEF, muted #DCD8D4; light bg #EFEFEF, surface #FFFFFF, ink #231F20, muted #514D4B; action #FF5001 dengan ink #181516; field dark #282526 / light #FFFFFF. Semua stylesheet lama tetap sebagai prefix byte-identik; tambahan hanya selector layout, spacing dan token existing. Tidak konsolidasi cascade historis pada batch ini. Dokumentasi DESIGN_BASELINE.md lama dipertahankan sebagai riwayat.

## Perubahan
- Beranda: semua tujuh/delapan menu ditampilkan sebelum empat kartu foto editorial (foto, kredit, CTA dan informasi tetap). Label harian menekankan angka yang tercatat, bukan seluruh konsumsi.
- Navigasi: sidebar existing ditata menjadi disclosure native pada viewport <=950 px, grid saat dibuka, header membungkus dan tidak sticky pada layar kecil. Desktop sidebar terbuka. Rute katalog memiliki ikon buku berbeda dari kalkulator resep. Menu/footer/route tetap.
- Periksa makanan: empat langkah dalam halaman yang sama, tanpa wizard yang memaksa urutan. Semua kontrol existing dipertahankan. Takaran kemasan dan nilai gizi lain dapat dibuka pengguna masyarakat, terbuka default pada tenaga kesehatan. Basis natrium, jumlah, komposisi dan konfirmasi tetap langsung terlihat; label tempel hasil AI disederhanakan. Panduan JSON/Copy, fallback dan validasi tidak berubah.
- Tidak ada perubahan formula (kecuali versi core), katalog, sumber, penyimpanan, AI prompt, API, data, foto, footer credit, atau penambahan fitur Android. Katalog Nusantara tetap otomatis tanpa impor JSON.

## Evidence
- Pemeriksaan baru: baseline 5/8 sesuai dan 3 tidak memenuhi desain baru; kandidat 10/10 sesuai termasuk 8 inspeksi kontrak + versi/precache dan sintaks. Ini pemeriksaan otomatis source/struktur, bukan 10 uji fungsional browser. RED diukur pada baseline immutable, bukan urutan TDD penuh sebelum patch.
- 69 file JavaScript non-vendor lolos node --check, 74 referensi precache tersedia. T04 membandingkan daftar kontrol markup dan body handler vision secara identik. T05 membandingkan seluruh aset, CSS prefix dan core kecuali versi. T06 mempertahankan kontrak menu/mode dan footer kecuali versi. T07 membandingkan modul data/AI/storage. T08 tidak ada hex baru dalam tambahan CSS.
- Chromium fixture: 12 kombinasi (360/768/1440 x dark/light x public/professional); markup komponen fixture tanpa script aplikasi, memakai CSS kandidat, jaringan diblokir. Periksa buka disclosure dengan Enter pada mobile, tautan Nusantara terlihat, jumlah tautan dan tidak ada overflow horizontal halaman fixture. 12/12 lulus. Ini bukan screenshot/tes runtime SARING. UAT fungsi actual, keyboard seluruh aplikasi, font online, PWA lifecycle, kontras computed seluruh state, keamanan penuh, hak distribusi, review domain, dan approval rilis masih NOT_RUN/BLOCKED. Tidak ada klaim WCAG penuh.
- SMARTPROMPT CORE/KNOWLEDGE alpha3 SP-BUNDLE-1 header STATIC; manifest independen dan adopsi versi framework tersendiri belum terkonfirmasi. Batas bootstrap tetap. P06/XP04/VDNA terbatas, P03 preservasi, P07 checkpoint. No upstream scripts.

## Instalasi & rollback
Staging terbatas saja. Cadangkan catatan via Sumber, privasi & cadangan. UPDATE hanya jika RC12 FULL identik; ekstrak dan timpa path sesuai struktur. Jika baseline tidak pasti gunakan FULL ke folder staging terpisah. Tutup tab/PWA lama, buka lagi dan periksa footer versi rc13-design1. Jangan hapus IndexedDB atau data browser. Uji mode masyarakat/nakes dan tema terang/gelap: semua menu termasuk Nusantara, foto dan kredit, menu disclosure via keyboard, isi label manual/OCR/AI, buka detail nilai gizi, perhitungan dan konfirmasi, simpan catatan, navigasi lama. Bila ada regresi rollback RC12 FULL dan pertahankan cadangan. Dilarang unggah dataset staging ke repository/Pages publik sebelum izin distribusi dikonfirmasi. Tidak ada deployment.

## Checkpoint berikutnya
Selesaikan desain katalog Nusantara (pencarian, status kelengkapan, CTA), perbandingan reformulasi per porsi, catatan harian, konsistensi komponen; pertahankan semua kemampuan. Uji aktual seluruh route sebelum menyatakan selesai. Android tetap ditunda. Tidak ada STABLE.
