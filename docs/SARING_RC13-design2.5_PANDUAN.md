# SARING RC13-design2.5 | Nutrition Label Intelligence
Kandidat staging terbatas. Baseline RC13-design2.4 lengkap.

## Penggunaan (kedua mode)
1. Buka Periksa makanan, pilih pangan/minuman kemasan atau bumbu berlabel. Pilih foto tabel gizi. Jika perlu, perbaiki foto secara opsional.
2. Baca tulisan pada foto. Pilih satu hasil foto. Di bawah tombol draf terlihat angka yang dapat diisi. Jangan menggabungkan beberapa foto secara otomatis.
3. Tekan Isi draf dari foto terpilih. Setujui penggantian bila sesuai. Angka yang dapat diidentifikasi masuk ke kolom natrium, takaran saji, jumlah sajian, energi, protein, lemak total, karbohidrat, gula. Panel takaran/nilai gizi terbuka. Lemak jenuh jika terbaca hanya referensi teks, tidak dipindahkan atau disimpan; tidak dianggap lemak total.
4. Cocokkan setiap angka dengan label asli, koreksi atau kosongkan jika tidak diketahui. Isi nama produk dan pilih dasar angka natrium serta jumlah/satuan konsumsi sendiri. Konfirmasi sebelum menghitung. Kalkulator tetap menghitung natrium; angka tambahan bukan perhitungan asupan makro atau rekomendasi klinis.
5. Untuk label ambigu, termasuk dua kolom, gunakan input manual setelah memeriksa label. Jangan mengubah angka kosong menjadi nol. Input manual, Cari angka natrium, AI pribadi, SANTAP, barcode, resep, dan editor foto tetap tersedia.

## Uji staging (bukan menu pengguna)
Buka docs/ocr-check-design2.5.html. Pastikan heading dan JSON menunjukkan RC13-design2.5. Tekan Jalankan uji OCR. Kriteria: 8 MATCH, worker ready, matches dan draftMatches masing-masing [true,true,true], issues kosong. A dan B dari uji sebelumnya; C label buatan, 260 mg, 40 g, 2 sajian, 180 kkal, protein 4 g, lemak total 6 g, lemak jenuh 2 g, karbohidrat 27 g, gula 5 g. Jika gagal, kirim hasil JSON diagnosis tanpa data pribadi. Uji aktual browser belum dijalankan oleh pengembang. Tes juga label nyata melalui Periksa makanan, termasuk foto olahan, mode masyarakat/nakes, light/dark, perangkat ponsel, dan perhitungan setelah verifikasi.

## Pemasangan dan rollback
Gunakan UPDATE hanya jika baseline RC13-design2.4 lengkap. Ekstrak, pertahankan path, ganti file sesuai paket. Untuk baseline lain gunakan FULL atau FULL 7 PART pada staging terbatas. Setiap bagian <=100 file, ekstrak semua bagian ke root yang sama. Jangan upload ZIP mentah. Cadangkan catatan sebelum update; tutup tab, buka ulang, periksa footer dan diagnostik baru. Jika rollback, pulihkan file FULL RC13-design2.4 termasuk sw.js, hapus file baru kandidat sesuai manifest jika perlu. Jangan hapus IndexedDB atau data situs. Rilis publik, termasuk GitHub Pages publik, masih diblokir hak redistribusi data, validasi ilmiah, regresi runtime dan approval.
