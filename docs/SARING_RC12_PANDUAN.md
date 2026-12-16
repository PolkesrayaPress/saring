# SARING RC12 | Defensive Red Team batch 01
Kandidat uji lokal/staging terbatas. Jangan unggah ke GitHub publik/Pages sebelum hak penggunaan data dan validasi domain diselesaikan.

## Pemasangan
- Pastikan baseline persis RC11.2 FULL STAGING. Cadangkan catatan melalui menu Sumber, privasi & cadangan. Ekstrak UPDATE dan ganti file sesuai jalur relatif. Jika baseline tidak pasti, gunakan FULL pada staging baru. Jangan hapus IndexedDB atau localStorage.
- Tutup seluruh tab/aplikasi PWA SARING, buka ulang, lakukan refresh, periksa footer RC12. Jika masih campuran versi, periksa Service Worker dan cache aset tanpa menghapus data catatan. Tidak ada jaminan upgrade runtime sebelum UAT.
- Rollback: kembalikan seluruh baseline RC11.2 FULL yang hash-nya dicatat, hapus hanya file tambahan RC12 bila diperlukan; cadangan catatan dipertahankan. Tutup tab dan muat ulang; jangan hapus data browser.

## Periksa makanan
1. Pilih jenis makanan dan foto. Saat foto atau jenis berubah, isian produk lama dan hasil dikosongkan; jumlah direset ke 1. Foto yang dipilih tetap tersedia saat jenis berubah.
2. Baca teks label atau ketik sendiri. SARING hanya memberikan saran angka pada baris natrium yang jelas. Jika bentuk label tidak dapat dipastikan, masukkan manual setelah pemeriksaan. Pilih dasar angka dan satuan sesuai label. Jangan menebak.
3. Jika menggunakan AI pribadi, gunakan instruksi, salin blok JSON dengan tombol Copy, kembali ke SARING, tempel dan periksa. Impor berhasil mengganti isian lama; jumlah direset ke 1, sehingga masukkan jumlah konsumsi aktual sebelum konfirmasi.
4. Verifikasi label asli dan centang konfirmasi. Hitung. Data yang tidak diketahui tetap kosong, bukan nol.
5. Catat hasil hanya jika benar-benar dikonsumsi; gunakan rencana untuk konsumsi mendatang.

## Resep Nusantara
Menu tersendiri pada kedua mode, katalog dimuat otomatis; tidak ada impor JSON resep. Pilih bahan setelah memeriksa sumber; takaran/natrium belum otomatis diisi. 376 entri, 308 dengan fragmen bahan, 68 belum memiliki bahan. Data belum disahkan. Paket staging mengandung katalog yang izin redistribusinya belum dikonfirmasi.

## UAT wajib sebelum rilis
Uji di kedua mode, tema gelap/terang dan desktop/ponsel: label dengan angka jelas, OCR ambigu, ubah foto setelah mengisi data, ubah mode, impor AI dengan basis dan tanpa nilai, hitung ulang/transfer, Resep Nusantara dan draf bahan, catatan/backup, PWA update/offline, semua rute lama. Catat browser, versi, langkah, hasil dan bukti. Jangan klaim lulus jika belum diuji. Tidak ada deployment otomatis.
