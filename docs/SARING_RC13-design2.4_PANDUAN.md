# SARING RC13-design2.4 | Perbaiki foto sebelum OCR
Kandidat untuk uji terbatas, bukan rilis publik. Android ditunda. Hak redistribusi data dan validasi domain belum terkonfirmasi.

## Penggunaan
1. Buka Periksa makanan, pilih jenis pangan, unggah foto label seperti biasa.
2. Jika foto sudah jelas, langsung tekan Baca tulisan pada foto. Jika miring atau tabel gizi terlalu kecil, buka **Perbaiki foto sebelum membaca (opsional)**.
3. Pilih foto yang ingin diperbaiki. Putar kiri/kanan 90° jika diperlukan. Buka Potong tepi dan sesuaikan tulisan untuk memotong bagian di luar tabel, mengatur kecerahan/kontras, atau abu-abu. Rotasi mengembalikan pengaturan crop ke nol karena arah tepi berubah. Crop memakai persentase tepi, bukan pemilihan objek otomatis.
4. Tekan Lihat hasil perbaikan. Bandingkan foto asli dan hasil. Jangan potong angka, satuan, atau judul tabel. Editor membatasi hasil olahan hingga 6 MP (sisi maksimum 3200 px), dengan PNG atau JPEG jika diperlukan; gunakan foto asli bila tulisan kecil lebih jelas pada foto asli.
5. Tekan Gunakan foto hasil perbaikan untuk OCR dan setujui penggantian. Draf pemeriksaan lama dikosongkan, catatan yang tersimpan tidak berubah. Tekan Baca tulisan pada foto. Gunakan teks/draf terpilih, cocokkan dengan label asli, isi dasar dan jumlah, konfirmasi sebelum menghitung.
6. Kembali ke foto asli mengembalikan foto terpilih saja; jika sudah diterapkan, persetujuan penggantian diperlukan. Foto lain tidak berubah. Tidak ada penyimpanan foto baru ke IndexedDB atau pengiriman ke API.

## Instalasi staging
Backup catatan. UPDATE hanya untuk baseline lengkap RC13-design2.3. Ekstrak ke root aplikasi sesuai struktur. Jangan unggah arsip ZIP sebagai file runtime. FULL berisi seluruh file; paket WebUpload berisi beberapa arsip dengan maksimum 100 file masing-masing. Periksa bahwa footer menunjukkan design2.4 dan halaman `docs/ocr-check-design2.4.html` menampilkan Diagnosis RC13-design2.4 dan JSON versi sama. Tutup tab lama dan reload. Jangan hapus data situs atau IndexedDB.

## Smoke test pada perangkat pengguna (NOT_RUN)
- Jalankan diagnosis; 8 aset MATCH, 2/2 label sintetis. Ini tidak menguji foto olahan.
- Foto label asli, putar kanan 90° dan kiri 90°, crop area kosong, periksa pratinjau, terapkan. Baca OCR ulang. Periksa natrium, takaran dan satuan dengan label asli; cek draf otomatis dan konfirmasi.
- Ubah atau reset foto setelah menghitung: draf/konfirmasi lama harus dibatalkan; simpan catatan hanya setelah menghitung ulang. Coba dua foto, edit foto 2 saja, cek kedua hasil terpisah.
- Coba batal saat penggantian foto dan saat OCR; foto asli serta input manual masih dapat digunakan. Uji pada mode masyarakat/nakes, terang/gelap, desktop dan ponsel; uji NutriBestie, barcode, Resep Nusantara, catatan dan backup/restore.

## Rollback
Gunakan FULL RC13-design2.3 dengan hash tercantum di SCOPE. Kembalikan semua file yang berubah; hapus hanya file yang ditambahkan pada diff kandidat bila ingin kembali persis, bukan data pengguna. Tutup tab dan buka ulang, periksa versi. Tidak ada migrasi schema. Jangan bersihkan IndexedDB. Jangan promosikan ke produksi sampai gate hak, domain, keamanan, runtime dan approval terpenuhi.
