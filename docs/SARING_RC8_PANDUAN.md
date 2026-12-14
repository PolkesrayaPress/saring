# SARING RC8 Personal AI Edition | Panduan uji terbatas

## Instalasi dan pembaruan
1. Cadangkan catatan dari menu Sumber, privasi & cadangan di RC7. Simpan juga ZIP RC7 FULL dan versi deployment yang sedang dipakai.
2. Untuk staging baru, ekstrak FULL. Bila menggunakan browser GitHub, ekstrak paket 6PART lalu ekstrak setiap PART secara terpisah. Unggah isi masing-masing PART ke root repository staging yang sama, bukan ZIP atau folder bernama PART. Pertahankan path subfolder, file .nojekyll dan semua nama. Jangan deploy di tengah upload; commit tiap batch pada staging/private branch. Jangan publikasikan data/foto yang haknya belum dipastikan. Website Pages tidak otomatis privat hanya karena repository privat.
3. Setelah semua bagian lengkap dan diverifikasi, jalankan di hosting staging HTTPS dengan akses terbatas. Tutup seluruh tab/PWA SARING versi lama (termasuk tab lain), buka kembali dan muat ulang hingga footer menunjukkan RC8. Service worker baru dapat menunggu tab lama ditutup. Jangan hapus site data/IndexedDB sebagai cara pertama memperbarui cache; catatan dapat hilang.
4. Database tambahan 376 resep tetap terpisah, impor lokal melalui panel Referensi Resep Nusantara jika diperlukan dan berhak; belum menjadi sumber natrium terverifikasi.

## Penggunaan
Pilih mode Masyarakat atau Tenaga Kesehatan. Keduanya memiliki enam kegiatan: Periksa makanan; Hitung natrium; Bijak berbelanja; Masak lebih sehat; Catat makanan; Belajar bijak garam. Mode Tenaga Kesehatan memiliki tambahan Evaluasi edukasi dan panel referensi teknis lama. Pilihan terkait terlihat dekat judul menu. URL hash lama tetap berlaku; mode masyarakat tetap tidak membuka Evaluasi edukasi. Menu bantuan tetap ada.

NutriBestie: pilih Periksa makanan, pilih jenis makanan/minuman, buka NutriBestie AI pribadi (opsional), salin instruksi (jika clipboard gagal, salin teks terpilih), buka ChatGPT/Gemini/Claude/Copilot sesuai akun, unggah foto label sendiri tanpa identitas/data kesehatan, tempel instruksi, salin JSON, kembali ke SARING, tempel dan klik Periksa data AI. Periksa nama, angka, satuan dan basis pada label asli. Centang konfirmasi dan hitung. Jika foto atau jenis berubah, gunakan kembali instruksi dan JSON yang sesuai. Untuk hasil SANTAP, pilih jenis yang sesuai sebelum impor. Jika AI tidak tersedia, isi label langsung atau gunakan OCR jika browser mendukung. Jangan memperlakukan data kosong sebagai nol. Foto hidangan tidak menentukan natrium.

## Gateway RC7
Tidak diperlukan key, token, origin atau Worker pada RC8. Client RC7 dan tes lamanya masih terdapat sebagai referensi dormant, bukan dependensi aplikasi atau precache RC8. Worker eksternal yang pernah dideploy tidak dimatikan oleh paket ini. Jika Worker hanya digunakan SARING dan pemilik ingin menghentikan pemakaian upstream, ubah GEMINI_ENABLED dan OPENROUTER_ENABLED menjadi false di runtime settings Worker tersebut, deploy konfigurasi itu secara manual. Jangan menghapus/mencabut key yang dipakai aplikasi lain. Ini opsional untuk menjalankan RC8 tetapi dianjurkan jika gateway lama tidak dipakai; tab RC7 lama mungkin masih aktif. Tidak ada perubahan akun atau kredensial oleh paket.

## UAT sebelum Sandbox
- Masyarakat: enam kegiatan, semua submenu, panduan, footer, layar ponsel dan desktop, terang dan gelap.
- Tenaga Kesehatan: tujuh kegiatan, rute penelitian, referensi BPOM/AKG/scientific/edukasi, akses lama.
- Periksa foto: label valid, angka tidak terbaca, foto hidangan, JSON salah/mode berbeda, copy manual, OCR dan manual, konfirmasi sebelum hitung/catat.
- Catatan lama, backup/restore pada salinan staging, data resep dan katalog, offline PWA setelah precache, update RC7 ke RC8.
- Benchmark dengan label asli dan ahli gizi; izin data/foto, privasi dan keamanan sebelum publikasi.

## Rollback
Jika kandidat bermasalah, backup catatan terbaru, pulihkan paket RC7 FULL lengkap (bukan sebagian file), gunakan origin staging yang sama, tutup seluruh tab/PWA, buka ulang sampai footer RC7. Worker RC7 hanya diperlukan jika sengaja mengaktifkan kembali API; jangan aktifkan ulang tanpa kebutuhan. Tidak ada migrasi storage dalam RC8. Rollback runtime belum diuji. Jika perlu restore, lakukan dari backup terverifikasi pada staging dan hindari menghapus data asli.
