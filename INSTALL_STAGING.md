# SARING publicux2 | Pembaruan staging

Basis: SARING v1.0.0-rc13-design2.7-i18n4. ZIP ini kumulatif dan mencakup manualai1, bilingual1, serta koreksi publicux2. Jangan menumpuknya di atas versi yang tidak cocok tanpa pemeriksaan hash. Paket berisi berkas berubah saja, bukan seluruh dataset/foto.

1. Buat salinan situs i18n4 lengkap di staging, cadangkan file dan ekspor catatan browser yang akan dipakai untuk uji.
2. Cocokkan versi dan SHA-256 basis dengan manifest. Hentikan bila berbeda.
3. Ekstrak ZIP di akar salinan staging. Pertahankan aset foto dan dataset yang tidak tercakup paket.
4. Jalankan melalui HTTP/HTTPS. Di mode masyarakat, pastikan hero bergambar, tujuh kartu menu, empat thumbnail dan tombol kembali ke menu tampil. Uji navigasi samping, isi label manual, bantuan AI opsional, hitung, catat, perubahan bahasa dan mode, serta reload PWA.
5. Tinjau hasil di ponsel dan desktop sebelum promosi. Paket tidak melakukan deploy.

Rollback: pulihkan salinan i18n4 dan muat ulang setelah cache service worker basis aktif. Catatan browser tidak diubah oleh paket, tetapi simpan ekspornya sebelum uji.
