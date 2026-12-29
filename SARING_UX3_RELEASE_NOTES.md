# SARING UX3 | Kandidat pembaruan UI dan teks

29 Desember 2026 WIB. Project ID SARING. Status CANDIDATE, khusus staging.

## Perubahan

- Ponsel: navigasi tetap Beranda, Periksa, Catatan, Menu. Menu membuka tujuh kegiatan publik dan bantuan. Tablet: bar cepat disembunyikan, satu panel menu dipakai. Desktop tetap menggunakan sidebar.
- Judul menu, teks label, produk kemasan, AI opsional, panduan dan FAQ diperjelas dalam bahasa Indonesia dan Inggris. Katalog produk tidak diperlakukan sebagai sumber angka natrium.
- Pada catatan harian dengan angka yang belum diketahui, meter terhadap acuan dewasa tidak ditampilkan dan total belum dapat dihitung dinyatakan di teks.
- Rute, data pengguna, rumus natrium, akses, URL, desain warna dan isi katalog tidak diubah. Penanda versi dan cache diperbarui agar file baru tidak tertukar dengan versi sebelumnya.

## Identitas dan instalasi

Paket ini adalah pembaruan parsial yang diturunkan dari `SARING-i18n4-ke-publicux2-UPDATE-STAGING(1).zip` SHA-256 `c398f004825653c91605d4cbc403cc600fdaec86fea817191b7f5a7a70c6c010`, dengan `nutrition-tools.js` yang byte-identik antara arsip lengkap dan paket pembaruan tersebut. Arsip lengkap `saring-main_freedev.zip` SHA-256 `75687a4a219b9b2fc4f67fec87964c447fd493bcebe9b8810b12569034e7ab39` dipakai hanya untuk membaca dependensi. Basis i18n4 paket asal belum diverifikasi terhadap versi terpasang.

Di staging, cadangkan seluruh berkas dan data browser terlebih dahulu. Cocokkan hash setiap berkas sasaran terhadap `before_sha256` pada manifest. Terapkan hanya bila seluruhnya cocok. Jangan menimpa versi situs yang berbeda atau menganggap paket ini aplikasi lengkap. Bersihkan cache service worker versi sebelumnya secara terkendali dan periksa kembali penyimpanan lokal. Jika tidak cocok, hentikan dan ambil salinan sumber yang sebenarnya dipasang. Rollback: pulihkan berkas cadangan sesuai daftar manifest dan lakukan refresh cache; jangan menghapus catatan pengguna.

## Verifikasi

Pemeriksaan saat pembuatan: parser sintaks Node untuk berkas JS yang berubah, keberadaan import dan aset service worker, pengikatan kontrol menu, serta CRC/struktur ZIP. Ini bukti statis dan tidak membuktikan layout atau fungsi runtime. Uji Playwright sempat dicoba, tetapi lingkungan tidak memiliki binary Chromium yang dapat dijalankan; browser, ponsel dan tablet NOT_RUN. Suite lama 554/571 dan 17 kegagalan adalah bukti historis, bukan hasil kandidat ini.

Sebelum pemasangan produksi: uji 320, 360, 390, 600, 768, 950, 1024 px; ID/EN, dua tema, kedua mode pengguna; navigasi keyboard, fokus, back, menu, deep link, penyimpanan dan cache; validasi ahli gizi untuk redaksi domain. Pastikan tidak ada overflow, panel tertutup, kehilangan menu, atau angka parsial yang tampak sebagai total lengkap. Kandidat belum memenuhi gerbang rilis stabil atau deployment.
