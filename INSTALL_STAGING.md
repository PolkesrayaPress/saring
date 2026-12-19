# SARING publicux1 | Pembaruan staging

Basis pembaruan: SARING v1.0.0-rc13-design2.7-i18n4. ZIP ini kumulatif dan mencakup perubahan manualai1, bilingual1, serta publicux1. Berisi berkas yang berbeda dari basis, tanpa seluruh dataset/foto.

1. Salin situs i18n4 lengkap ke staging dan buat cadangan file serta ekspor catatan browser untuk pengujian.
2. Cocokkan versi dan SHA-256 berkas basis dengan manifest. Hentikan bila berbeda.
3. Ekstrak ZIP di akar salinan staging. Jangan hapus dataset atau aset yang tidak ada di paket.
4. Jalankan melalui HTTP/HTTPS. Uji mode masyarakat di ID dan EN: beranda, navigasi tambahan, isi label manual, AI opsional, hitung, catat, kembali, pergantian mode, dan muat ulang setelah service worker baru aktif. Periksa mode tenaga kesehatan dan halaman lain.
5. Tinjau terjemahan dan istilah kesehatan sebelum promosi. Paket ini tidak melakukan deploy.

Rollback: pulihkan salinan i18n4 dan muat ulang setelah cache service worker basis aktif. Catatan browser tidak diubah oleh paket, tetapi simpan ekspornya sebelum uji.
