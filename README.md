# RC13-design2.7 | Table & Unit Intelligence (STAGING kandidat)
Draf tabel dari satu foto dengan judul kolom eksplisit, pemilihan dasar angka, pemisahan %AKG dan penolakan satuan/kolom ambigu. Per kemasan hanya referensi; tidak ada konversi otomatis. Lihat docs/SARING_RC13-design2.7_PANDUAN.md dan docs/ocr-check-design2.7.html. Validasi label nyata dan hak distribusi belum tuntas.

# RC13-design2.6 | Ingredient Intelligence (STAGING kandidat)
Ekstraksi draf komposisi satu foto, pratinjau istilah natrium dari kamus existing, konfirmasi produk sama sebelum mengisi komposisi. Tidak menghitung natrium dari komposisi. Lihat docs/SARING_RC13-design2.6_PANDUAN.md dan docs/ocr-check-design2.6.html. Hak data dan validasi runtime/domain belum tuntas.

# RC13-design2.5 | Nutrition Label Intelligence (STAGING kandidat)
Draf OCR satu foto diperluas: energi, protein, lemak total, karbohidrat, gula; lemak jenuh hanya referensi teks. Angka ambigu ditolak; verifikasi pengguna dan dasar natrium tetap wajib. Mesin/model, formula, data, penyimpanan, desain dan seluruh rute existing dipertahankan. Lihat docs/SARING_RC13-design2.5_PANDUAN.md. Diagnostik docs/ocr-check-design2.5.html. Hak distribusi dan validasi runtime/domain belum tuntas.

# RC13-design2.4 | Pengolahan foto OCR (staging terbatas)
Editor foto lokal opsional: rotasi, crop tepi, kecerahan, kontras, abu-abu, perbandingan foto asli dan hasil, terapkan/reset per foto. OCR membaca foto aktif setelah konfirmasi dan baca ulang; draf lama dibatalkan. Tidak ada perubahan mesin OCR, formula atau data. Lihat docs/SARING_RC13-design2.4_PANDUAN.md dan docs/ocr-check-design2.4.html. Riwayat berikut historis. Hak distribusi dan pengujian domain/runtime belum tuntas.

# RC13-design2.3 | OCR label draft (staging only)
See docs/SARING_SCOPE_RC13-design2.3.md. Open docs/ocr-check-design2.3.html for version-specific synthetic diagnostics. In Periksa makanan use Isi draf dari foto terpilih, check the original label, enter name and choose basis and amount unit manually. No public deployment until rights and validation are complete.

# RC13-design2.2 | OCR startup diagnosis (STAGING candidate)
Worker-reported startup errors now propagate to the adapter; synthetic-label developer diagnostic checks eight relevant asset hashes and logs actual startup phase and error. No engine, model, nutrition, UX layout or storage changes. Actual browser recognition remains unverified. See docs/SARING_OCR_RC13-design2.2.md. Do not publish before required tests and rights.

# RC13-design2.1 | OCR runtime integration (STAGING candidate)
Pinned Tesseract.js 6.0.1, core 6.0.0 and Indonesian/English models bundled. Existing UX, calculations and verification unchanged. See docs/SARING_OCR_RC13-design2.1.md for actual verification status. Earlier entries historical. Do not publish before data rights and required tests.

# RC13-design2 | OCR reliability & UX (candidate staging incomplete)
OCR progress, cancel and specific errors, per-photo fallback. Two language models included, JS/worker/WASM engine not bundled. No claim full OCR success. See docs/SARING_OCR_RC13-design2.md. Prior sections are historical. Existing data, menus and formulas retained. Do not publish.

# RC13-design1 | Design & UX Foundation (staging terbatas)
Beranda dan navigasi lebih terarah, Periksa makanan empat langkah, detail gizi terbuka default untuk tenaga kesehatan. Semua kontrak domain dipertahankan. Lihat docs/DESIGN_SYSTEM_RC13-design1.md. Pengujian aplikasi lengkap belum dilakukan; hak distribusi belum dikonfirmasi, jangan publikasikan. Riwayat di bawah historis.

# RC12 | Defensive Red Team, batch 01 (KANDIDAT STAGING TERBATAS)
Pemeriksaan label lebih konservatif; pergantian foto/jenis makanan mengosongkan isian lama dan hasil, dasar angka serta satuan dipilih eksplisit. Resep Nusantara tetap menu tersendiri, dimuat otomatis tanpa impor pengguna. Tidak ada perubahan katalog, AI pribadi, CSS atau penyimpanan. Lihat docs/SARING_RC12_PANDUAN.md. Hak redistribusi belum dikonfirmasi, jangan unggah ke repository publik atau Pages. Riwayat sebelumnya bersifat historis.

# RC11.2 | Resep Nusantara siap dibuka (KANDIDAT STAGING TERBATAS)
Menu Resep Nusantara langsung tersedia pada kedua mode dan dari Masak lebih sehat. Katalog 376 entri kandidat otomatis dimuat dari aset lokal aplikasi; pengguna tidak perlu impor, simpan, atau hapus file. Data 308 entri berisi fragmen bahan; 68 entri belum memiliki rincian bahan. Seluruh angka gizi dari sumber tambahan telah dikosongkan pada salinan katalog, sumber asli tidak diubah. Hanya bahan terpilih dan sudah diperiksa dapat masuk sebagai draf kosong. Tidak ada API baru. 75 resep Kalimantan Tengah tetap pada Masak lebih sehat. Katalog tambahan masih PENDING/UNVERIFIED; paket ini hanya untuk uji lokal/staging terbatas, JANGAN unggah ke repository publik atau Pages sebelum hak penggunaan diverifikasi. Lihat docs/SARING_RC11.2_PANDUAN.md. Riwayat versi di bawah bukan petunjuk penggunaan aktif.

## RC11.1 Nusantara Recipe Intelligence (historical)
Katalog telaah Nusantara dapat diingat lokal setelah impor dengan persetujuan; hanya nama/fragmen bahan yang dipilih ditransfer sebagai draf kosong. Tidak ada dataset tambahan dalam paket, angka gizi terverifikasi atau API. Lihat `docs/SARING_RC11.1_PANDUAN.md`. Riwayat versi di bawah tetap historis.

# RC10.2 FULL: Petunjuk kembali ke SARING (uji terbatas)
Jawaban AI diminta berisi satu blok JSON dan satu petunjuk salin kode, kembali ke SARING, tempel, periksa. Salin blok kode saja. Parser menerima JSON biasa, blok kode, atau blok kode dengan petunjuk tetap persis. Tidak ada API. Lihat docs/SARING_RC10.2_PANDUAN.md.

# RC10.1 FULL: Copy JSON NutriBestie (uji terbatas)

Instruksi AI pribadi sekarang meminta satu blok kode Markdown JSON agar pengguna dapat menekan Salin kode jika antarmuka AI menyediakannya. Tempel hasil di SARING dan periksa label asli. Fallback salin manual tersedia. Tidak ada API baru. RC10 dan sebelumnya merupakan riwayat.

# RC10 FULL: Nutrition Calculation Engine (uji terbatas)

Kalkulator resep menggunakan jumlah porsi awal dan baru, berat siap santap opsional, serta perbandingan total/per porsi/per 100 g. Seluruh natrium bahan diasumsikan tetap; nilai tidak diketahui tetap null. Contoh ilustratif dan hasil baru tidak lengkap tidak dapat ditransfer. AI pribadi, menu, data, formula inti dan CSS dipertahankan. Lihat `docs/SARING_RC10_PANDUAN.md`. RC9 dan versi sebelumnya di bawah adalah riwayat.

# RC9 FULL: Food & Recipe Intelligence (uji terbatas)

RC8 Personal AI dan navigasi dipertahankan. RC9 menambah telaah kandidat rujukan bahan dalam Referensi resep Nusantara, filter prioritas, tanpa transfer ke kalkulator. JSON telaah tetap lokal terpisah. Tidak ada API baru, tidak ada validasi ilmiah atau izin redistribusi yang diklaim. Lihat `docs/SARING_RC9_PANDUAN.md`.

# RC8 FULL: Personal AI Edition (uji terbatas)

API gateway RC7 dinonaktifkan dari alur aktif. NutriBestie AI pribadi opsional menggunakan salin instruksi, unggah manual di AI pilihan pengguna, dan impor JSON; OCR/manual tetap tersedia. Enam kegiatan utama pada kedua mode, ditambah Evaluasi edukasi pada mode profesional. Semua URL lama dan modul tetap tersedia sesuai mode. Lihat `docs/SARING_RC8_PANDUAN.md`. Bagian RC7/RC6 di bawah merupakan riwayat, bukan petunjuk instalasi RC8. Jangan publikasi sebelum validasi domain, runtime, keamanan dan hak sumber.

# RC7 FULL: NutriBestie Adaptive AI Gateway (uji terbatas)

Gunakan aplikasi RC7 dan Worker RC7 bersama. Panduan `docs/SARING_RC7_PANDUAN_API.md`. Gemini perlu konfirmasi proyek Free Tier tanpa penagihan; status konfigurasi tidak membuktikan koneksi. Jeda lokal Worker bukan kuota global. Tidak ada penambahan provider, perubahan database, rumus atau palet. RC6 dan versi lebih lama di bawah merupakan riwayat. Rollback ke RC6 FULL dan Worker RC6 secara berpasangan. Jangan publikasi sebelum gate hak, runtime, keamanan dan domain selesai.

# RC6 FULL: NutriBestie dual API (uji terbatas)

Panel Periksa foto & label menyediakan Gemini dan OpenRouter Free lewat gateway Worker terpisah. Kunci API di secret server, token akses hanya di memori halaman. Baca `docs/SARING_RC6_PANDUAN_API.md`. Tidak ada aktivasi otomatis, tidak ada perubahan data atau kalkulator. RC5 FULL di bawah adalah riwayat, bukan langkah instalasi RC6. Rollback ke RC5 FULL setelah cadangan. Tidak untuk publik sebelum gate hak sumber dan domain terpenuhi.

## RC5 FULL: rekonstruksi paket lokal (2026-12-14)
Paket FULL ini dirakit dari enam PART RC2, lalu UPDATE RC3, RC4, RC5 secara berurutan. Tidak perlu memasang update satu per satu bila menggunakan FULL ini. Versi runtime tetap 1.0.0-rc5. Gunakan hanya untuk uji lokal/staging yang aksesnya terbatas. Jangan unggah ke repository publik atau hosting publik sebelum hak seluruh sumber dipastikan. Ekstrak isi ZIP ke direktori staging baru; jalankan melalui hosting HTTP/HTTPS yang berizin, bukan membuka index.html langsung melalui file://. Simpan cadangan JSON catatan dan salinan file RC4 terlebih dahulu. Tutup tab lama; pastikan semua file berasal dari paket yang sama sebelum membuka kembali. Buka Masak Lebih Sehat > Referensi resep Nusantara, impor file SARING_RESEP_NUSANTARA_REVIEW.json terpisah. Data 376 entri masih telaah, tidak masuk kalkulator dan hilang saat sesi berakhir.
Rollback: tutup tab, pulihkan seluruh RC4 dari paket FULL-Reconstructed yang disertakan terpisah, gunakan kembali cache versi yang sesuai pada origin/scope staging, cek catatan sebelum/sesudah. Jangan hapus storage pengguna tanpa backup. Hasil tes sebelumnya adalah historis; pemeriksaan saat ini hanya struktur, hash, referensi statis, dan sintaks, bukan eksekusi aplikasi. Lihat manifest rekonstruksi eksternal dan TEST_REPORT. Hak redistribusi, validasi ahli, regresi penuh dan PWA native belum ditutup.

---
Dokumentasi pengembangan sebelum rekonstruksi FULL (termasuk petunjuk paket UPDATE):


## RC5: Referensi resep Nusantara (telaah lokal)
- Di menu Masak lebih sehat / Kurangi garam resep, buka Referensi resep Nusantara. Impor `SARING_RESEP_NUSANTARA_REVIEW.json` yang dikirim terpisah. 376 entri kandidat, 10 sumber, termasuk 68 varian Progas dari 34 menu. Tidak ada data resep baru yang dibundel ke aplikasi.
- Cari berdasarkan nama/bahan, sumber dan kelompok sasaran. Angka natrium mentah tanpa satuan tetap tidak terverifikasi; semua `sodium_mg` null. Bahan mungkin tidak lengkap, nilai gizi lain perlu telaah. Tidak ada pemindahan angka atau bahan ke kalkulator.
- Pasang hanya pada salinan lengkap RC4 yang sudah berjalan: backup file dan catatan, tutup tab, timpa anggota UPDATE RC5 sesuai path. Jangan mengekstrak UPDATE ini sebagai aplikasi mandiri. Uji staging, kedua mode, impor, hapus sesi, fungsi lama dan cache. Rollback dengan memulihkan seluruh RC4 termasuk file service worker dan cache setelah backup; hapus file baru recipe-review.js dan tests/recipe-review-rc5.test.js bila perlu.
- Kandidat uji lokal, bukan STABLE; full RC4 tidak tersedia di batch ini. Hak publikasi belum dikonfirmasi. Jangan unggah JSON resep ke repo publik.

<p align="center"><img src="assets/icon-192.png" alt="Logo SARING" width="112"></p>

# SARING | Saring Sebelum Memilih

**Sistem Analisis dan Rekomendasi Interaktif tentang Natrium dan Garam**

**Aplikasi edukasi gizi preventif untuk membantu masyarakat lebih bijak mengonsumsi garam dan natrium.**

**Versi:** `1.0.0-rc10.2` · **Status:** Kandidat rilis uji terbatas · **Akses:** Gratis · **Katalog:** 9.810 referensi pangan awal + 9.266 entri produk + 85 entri pangan Dayak + 75 contoh resep lintas edisi

SARING membantu masyarakat memeriksa informasi gizi pada kemasan, mengenali sumber natrium tersembunyi, mencari informasi pangan, menghitung jumlah natrium sesuai porsi, membandingkan pilihan makanan, serta mencoba mengurangi garam dalam masakan. Aplikasi ini gratis, nonkomersial, dan tidak memerlukan akun.

SARING ditujukan untuk masyarakat umum, keluarga, mahasiswa, pendidik, dan pendamping kegiatan literasi gizi. Aplikasi ini bukan alat diagnosis, terapi, atau pengganti penilaian tenaga kesehatan.

> **Status paket:** v1.0.0-rc2, kandidat uji lokal/terbatas. Seluruh katalog sudah dibundel, tetapi hak redistribusi TKPI, NutriSurvey, AndraFarm dan CSV produk Indonesia, kedua buku pangan Dayak dan hak publikasi dokumentasi foto belum dipastikan secara independen. Jangan memublikasikan paket lengkap melalui repository atau website publik sebelum ketentuan sumber dipenuhi. Status gratis tidak dengan sendirinya memberikan hak redistribusi.

## Isi README

- [Mulai menggunakan SARING](#mulai-menggunakan-saring)
- [Local Menu Planner (alpha25)](#local-menu-planner-alpha25)
- [Visual Portion Intelligence (alpha24)](#visual-portion-intelligence-alpha24)
- [Dayak Smart Kitchen (alpha23)](#dayak-smart-kitchen-alpha23)
- [Dua belas modul](#dua-belas-modul)
- [Analisis foto dan label](#analisis-foto-dan-label)
- [Database pangan bawaan](#database-pangan-bawaan)
- [Desain dan aksesibilitas](#desain-dan-aksesibilitas)
- [Panduan dan FAQ](#panduan-dan-faq)
- [Instalasi untuk pengelola](#instalasi-untuk-pengelola)
- [Struktur repository](#struktur-repository)
- [Pengujian dan status rilis](#pengujian-dan-status-rilis)
- [Pembaruan dan pemulihan](#pembaruan-dan-pemulihan)
- [Privasi dan batasan](#privasi-dan-batasan)
- [Pengembang](#pengembang)

## Mode Masyarakat dan Tenaga Kesehatan (RC2)
Mode Masyarakat adalah default: enam kegiatan utama. Pilih Mode Tenaga Kesehatan pada header untuk membuka 12 modul, referensi ALG/AKG/Nutri-Level, telaah data label tambahan dan evaluasi edukasi. Mode bukan verifikasi profesi atau otorisasi. Preferensi disimpan lokal terpisah dari catatan; berpindah mode pada halaman kerja meminta konfirmasi karena isian yang belum disimpan dapat hilang. Data tersimpan tidak dimigrasikan. Pada mode masyarakat subfitur pangan, pembanding, rencana, rempah dan kebiasaan keluarga tersedia dari kegiatan terkait. Kalkulator lama dan resep multibahan tersedia di bagian pilihan lain.

**Hitung Natrium:** isi mg per sajian, ukuran saji, jumlah yang digunakan, satuan yang sama, jumlah porsi dan sumber. **Masak Lebih Sehat:** contoh Juhu 10 g garam, 30% atau 40% diganti MSG murni dengan berat sama; hasil kontribusi bumbu 3.930 menjadi 3.120 atau 2.850 mg. Total resep dan per porsi hanya ditampilkan jika data yang diperlukan diketahui. Contoh bukan takaran anjuran, bukan uji rasa/laboratorium. Mode Tenaga Kesehatan juga memiliki telaah sebagian kriteria natrium CISDI di pembanding, panduan teach-back di Belajar, serta pusat referensi di Sumber/privasi. Belum mencakup seluruh AKG, WHO benchmark per kategori, atau seluruh NPM. Data Harvester tetap staging; tidak ada produk baru yang dibundel. Lihat [scope](docs/SARING_SCOPE_RC2.md) dan [test report](docs/TEST_REPORT.md).

## Mulai menggunakan SARING

1. Buka alamat website SARING yang disediakan pengelola melalui browser. Tidak perlu membuat akun.
2. Pilih menu **Periksa foto & label** jika memiliki kemasan makanan atau minuman. Jika sudah mengetahui nama bahan dan beratnya, pilih **Daftar pangan** atau **Hitung natrium**.
3. Periksa nama pangan, jumlah yang dimakan, satuan, dan sumber angka natrium sebelum menghitung. Apabila angka belum diketahui, biarkan kosong; jangan mengisinya dengan nol atau angka perkiraan tanpa dasar.
4. Gunakan **Bandingkan makanan**, **Kurangi garam resep**, atau **Rencana natrium harian** untuk membantu merencanakan pilihan berikutnya.
5. Simpan catatan bila diperlukan. Gunakan menu **Panduan penggunaan** untuk petunjuk langkah demi langkah.

Database bawaan dimuat otomatis pada pembukaan website. Pengguna tidak perlu mengimpor sembilan file JSON secara manual. Koneksi internet diperlukan untuk pemuatan awal dari hosting. Penggunaan offline bergantung pada keberhasilan penyimpanan aset oleh service worker; fungsi AI eksternal dan pemuatan font dari internet tidak dijamin tersedia offline.

## Runtime Hardening (alpha29)
- Penyimpanan memeriksa snapshot data tersimpan di transaksi IndexedDB readwrite yang sama. Jika tab lain menyimpan terlebih dahulu, penulisan lama ditolak; salin isian yang belum disimpan, muat ulang, periksa perubahan, lalu ulangi. Gunakan satu tab; alpha28 yang masih terbuka tidak memiliki perlindungan ini. Tidak ada penggabungan otomatis atau perubahan schema.
- Cadangan membaca record tersimpan terbaru; bila penyimpanan gagal dibaca atau tidak valid, aplikasi menolak ekspor kosong palsu. Cadangan JSON tidak terenkripsi, jangan commit ke GitHub. Batas impor 20 MB tetap berlaku; file cadangan yang sangat besar mungkin perlu bantuan pengelola, tanpa mengubah data asli.
- Precache meminta ulang HTTP cache saat pemasangan SW. Foto atlas dimuat saat dibutuhkan, dicocokkan SHA-256 dengan manifest versi cache, lalu disimpan jika ruang mencukupi. Foto yang belum dimuat tidak dijamin offline. URL lain tidak dikendalikan oleh SW. Cache alpha29 dipisahkan menurut scope website; cache versi lama tanpa scope dibiarkan agar tidak menghapus cache aplikasi lain pada origin yang sama. Jangan memublikasikan pembaruan sebagian; tutup tab versi lama setelah paket lengkap tersedia. Kontrol versi cache bukan bukti deployment atomik.
- OCR native dibatasi waktu 15 detik per deteksi; startup Tesseract opsional 30 detik, pengenalan 45 detik per foto, penghentian 5 detik. Ini bukan batas total batch dan bukan jaminan pembatalan proses native. Library Tesseract tetap tidak tersedia; DNS registry gagal. Input manual dan pemeriksaan label asli tetap wajib. Tidak ada OCR baru yang diklaim bekerja.
- Rollback alpha29 ke alpha28: simpan backup di luar repository, tutup semua tab, pulihkan paket/cache alpha28 pada lingkungan uji. Schema sama; alpha28 tidak melindungi penulisan stale-tab. Pengujian IndexedDB/PWA native pada hosting belum berhasil dijalankan; hak sumber dan review ahli tetap terbuka.

## Dashboard & Tantangan Bijak Garam (alpha28)

- **09 Catatan makan → Tren natrium tercatat:** pilih 7 atau 30 hari hingga hari ini. Ringkasan mencakup hari dengan catatan, hari dengan angka, subtotal yang diketahui, entri tanpa angka, dan hingga lima nama pangan dengan subtotal tercatat terbesar. Hari tanpa catatan dan hari yang seluruh angkanya kosong tidak dianggap nol. Rencana menu ditampilkan terpisah; tidak ada klaim kepatuhan, total asupan lengkap, atau sisa jatah. Batang berskala sama dalam periode terpilih.
- **11 Kebiasaan sehat keluarga → Tantangan Bijak Garam 30 Hari:** mulai hari ini, lakukan kegiatan edukasi, lalu tandai secara manual. Tanda hari ini bisa dibatalkan. Hari terlewat tidak dihitung sebagai kegagalan; tidak bisa menandai hari lain. Mulai ulang memerlukan konfirmasi dan hanya mengganti catatan tantangan. Kemajuan tidak membuktikan perubahan konsumsi atau kesehatan.
- Satu siklus tantangan per perangkat; tanggal mengikuti jam perangkat. Cadangan JSON memuat field opsional `challenge`. Cadangan lama tetap dapat diterima. Catatan lokal belum terenkripsi; jangan unggah cadangan ke repository.

## Smart Barcode & Label Review (alpha27)

- Menu 04 Daftar Pangan > Cari produk kemasan > Foto barcode (opsional): pilih foto atau gunakan pilihan kamera bila perangkat menyediakan. Tekan Baca barcode, cocokkan digit dengan kemasan, kemudian Gunakan kode untuk mencari. Tidak ada kamera video kontinu. Cari kode secara tepat (termasuk pasangan UPC-A/EAN-13 dengan nol di depan); kode ganda perlu diperiksa, tanpa pengisian natrium. Kode tidak dikenal tetap dapat diperiksa lewat label manual.
- Pemindaian menggunakan BarcodeDetector bila tersedia, ditambah decoder lokal EAN-13/EAN-8/UPC-A untuk gambar lurus, terang dan tajam dengan ruang putih di kiri-kanan. Decoder bukan pengenal universal; foto miring, kabur, format lain dan kegagalan pembacaan memerlukan input manual. Batas 10 MB per foto; resolusi yang telah didekode maksimal 24 MP. Uji sintetis tidak membuktikan akurasi kamera nyata.
- Menu 01 Periksa foto dan label: pilih foto, tekan Baca teks foto jika OCR didukung; pilih satu hasil foto, periksa, tekan Gunakan teks foto terpilih; perbaiki teks di kolom label dan tekan Cari angka natrium. Konfirmasi label, satuan dan basis sebelum menghitung. Hasil foto tidak dicampur, tidak otomatis mengisi natrium dan tidak disimpan sebagai data baru. Input manual dan bantuan AI opsional tetap ada.
- OCR TextDetector eksperimental atau Tesseract.js yang dipasang lokal secara terpisah. Dependensi Tesseract belum dibundel: unduhan registry gagal DNS dalam lingkungan pembangunan. Tidak ada integrasi CDN atau API berbayar baru. Uji OCR memakai detektor simulasi, bukan akurasi pengenalan tulisan asli. Pada browser tanpa mesin OCR, ketik label sendiri. Fitur penuh lintas-browser dan native kamera/PWA masih perlu UAT.
- Rujukan teknis: https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector dan https://github.com/naptha/tesseract.js/blob/master/docs/local-installation.md .

## Scientific Validation & Research (alpha26)

Audit teknis katalog dan pencocokan 21 nilai natrium dari dua buku serta 12 baris TKPI. Bukan validasi ilmiah independen. Parser petunjuk label menolak angka bertanda, pemisah ribuan, desimal dan rentang yang ambigu; periksa label asli dan isi manual. Tidak ada perubahan nilai gizi atau foto. Lihat [audit](docs/AUDIT_SCIENTIFIC_ALPHA26.md), [instrumen telaah dan UAT](docs/INSTRUMEN_VALIDASI_ALPHA26.md), [test report](docs/TEST_REPORT.md).

## Local Menu Planner (alpha25)

Buka 07 Rencana natrium harian, lalu Susun menu harian. Pilih tanggal dan kelompok waktu makan (sarapan, siang, malam, selingan/minuman) serta kategori pangan. Cari pangan lokal, resep lokal lintas edisi, rujukan TKPI terpilih, atau daftar pangan umum. Pilih rujukan untuk melihat identitas dan sumber; tombol Gunakan nama dan sumber tidak mengisi angka natrium. Isi jumlah, satuan yang cocok dengan basis, angka dari sumber yang telah diperiksa (kosong jika belum diketahui), lalu konfirmasi dan simpan. Jangan hitung hidangan utuh sekaligus bahan yang sudah tercakup. Edit atau hapus komponen bila rencana berubah.

Hasil kalkulator/resep yang dikirim ke modul 07 dapat menjadi draf komponen; gunakan satu sajian bila angka sudah merupakan jumlah yang dihitung. Tidak ada penyimpanan otomatis. Subtotal per waktu makan dan nilai yang belum diketahui ditampilkan. Total sehari dan selisih acuan dewasa hanya tersedia jika semua nilai diketahui, menu tidak kosong, dan pengguna mengonfirmasi kelengkapan; acuan bukan target pribadi atau evaluasi kecukupan gizi. Tidak ada penggabungan otomatis dengan Catatan makan. Catat konsumsi hanya setelah benar-benar makan.

Maksimal 200 komponen lintas tanggal; tersimpan dalam field opsional menuPlans pada cadangan JSON versi 1.0, tanpa perubahan skema IndexedDB. Cadangan lama tetap dapat dibaca. Konfirmasi kelengkapan diulang setiap kali menu berubah atau tanggal dipilih. Tidak ada menu diet otomatis atau nilai gizi baru. Simpan cadangan alpha25 sebelum rollback: alpha24 belum mengenali menuPlans dan dapat membuang field ini saat menyimpan ulang. Jangan mengunggah cadangan pribadi ke GitHub.

## Visual Portion Intelligence (alpha24)

Di **03 Hitung natrium**, buka bagian Porsi yang pernah ditimbang. Nolkan timbangan dengan wadah, timbang hanya bagian yang dimakan, isi nama, cara olah, gram dan tanggal, lalu konfirmasi. Foto opsional JPG/PNG/WebP maksimal 8 MB dikonversi ke JPEG dengan sisi terpanjang maksimal 640 px dan data URL maksimal 120.000 karakter. Maksimum 30 contoh pribadi. Jangan foto wajah atau identitas pribadi. Foto tersimpan di browser, tidak dikirim ke server, dan ikut dalam cadangan JSON tanpa enkripsi. Catatan dapat dihapus satuan. Foto atlas publik tetap tidak mempunyai berat terkalibrasi.

Untuk menggunakan ulang, isi nama yang sama, gunakan satuan gram dan konfirmasi kesesuaian cara olah serta bagian yang dimakan. Berat lama adalah perkiraan untuk porsi baru, bukan penimbangan baru. Modul 06 juga dapat memakai berat contoh untuk jumlah baru tanpa mengubah jumlah awal atau angka natrium. Tidak ada taksiran berat otomatis dari foto, tidak ada konversi sendok atau mangkuk otomatis, tidak ada angka natrium yang diturunkan dari gambar. Data lama tetap diterima; field `portions` opsional pada skema cadangan 1.0.

## Dayak Smart Kitchen (alpha23)

Di modul 06, pilih contoh resep lokal, periksa edisi, lengkapi sumber angka natrium dan takaran, lalu hitung perubahan. Hasil merinci kontribusi natrium setiap bahan sebelum dan sesudah, beserta sumber dan basis angka. Persentase hanya ditampilkan apabila kedua total lengkap dan total awal positif. Perubahan input membatalkan hasil lama. Resep pengawetan tetap tidak dapat dimuat otomatis. Tidak ada angka gizi baru atau substitusi bumbu otomatis.

## Dayak Visual Food Atlas (alpha22)

- 119 file WebP terhubung ke 68 entri pangan dan 51 resep. Bukan 119 objek atau foto unik yang telah divalidasi secara independen. 101 gambar berasal dari DOCX 2026 berlabel Sumber Foto: Penulis; 18 berasal dari bab bahan pangan PDF 2025 yang judul halamannya cocok. Kredit individual dan hak publikasi belum dipastikan. Foto tidak mengesahkan spesies, porsi, bentuk pengolahan, atau nilai gizi.
- Pada menu **04 Daftar pangan**, pilih **Katalog visual** di pilihan Tampilan, cari nama/edisi, lalu buka informasi pangan. Menu **06 Kurangi garam resep** menampilkan gambar jika ada untuk edisi terpilih. Foto yang kosong tidak digantikan foto pangan lain.
- Pada menu 04, buka **Pengelolaan data tambahan (opsional, untuk pengelola)**, lalu **Buka pengelola foto**. Pilih JPG/PNG/WebP satuan, beberapa file, atau ZIP foto. Gunakan ID katalog sebagai nama file jika ingin usulan yang spesifik. Nama yang ambigu perlu dipilih sendiri. Isi kredit, sumber, halaman/keterangan dan hak penggunaan; konfirmasi setiap foto, lalu unduh ZIP perubahan. Maksimal 160 foto, 12 MiB per foto, 50 MiB total; HTTPS diperlukan untuk hash browser. Ekspor tidak mengubah GitHub atau data gizi.
- Ekstrak ZIP perubahan ke salinan paket yang digunakan saat ekspor. Manifest lengkap dan file baru berada di `assets/food-atlas/`. Jangan menimpa perubahan pengelola lain; integrasikan dalam satu batch rilis yang memeriksa hash dan memperbarui versi/cache. Foto atlas dimuat saat diperlukan dan tidak diprakache pada instalasi PWA; offline foto tidak dijamin. Jika foto belum tersedia, tampilkan keterangan sederhana.
- Seluruh foto atlas masih untuk uji lokal/terbatas. 24 gambar resep dari PDF 2025 ditahan karena asal fotografi belum jelas; sebagian gambar bahan tidak dipakai karena ambiguitas atau ketidaksesuaian visual. Tidak ada gambar AI generatif baru. Rincian: [inventaris](docs/ATLAS_SOURCE_INVENTORY.json) dan [kredit](PHOTO_CREDITS.md).

## Pangan lokal dan resep Kalimantan Tengah (alpha21)

Data berasal dari dua buku karya Yetti Wira Citerawati SY dan Anisa Silvianti: *Warisan Pangan Dayak Kalimantan Tengah: 51 Resep dan Profil Gizi* (naskah 2026) dan *Dari Huma ke Dapur: Filosofi dan Cita Rasa Masakan Khas Dayak Kalimantan Tengah* (Polkesraya Press, 2025, E-ISBN 978-623-89899-0-4).

- **04 Daftar pangan:** 85 entri tambahan berdasarkan edisi dan basis sumber, terdiri dari 68 profil gizi dan 17 identitas tanpa tabel. Gunakan pencarian nama lokal dan filter edisi; 68 profil juga tersedia dalam pencarian umum dengan status perlu telaah. Tidak semua profil mencantumkan natrium; hanya 16 entri memuat angka tersebut (termasuk 2 satuan penukar dan 1 padanan oyong). Tidak ada data kosong yang diubah menjadi nol.
- **06 Kurangi garam dalam resep:** 75 contoh dari bab resep kedua buku (51 + 24), termasuk 823 baris bahan, takaran asli, porsi dan profil gizi yang tercantum. Contoh berdasarkan edisi tidak dihitung sebagai hidangan unik. Enam entri tidak memiliki jumlah porsi yang ditetapkan; lima profil mencantumkan angka natrium. Angka tersebut tampil sebagai referensi, tidak dipakai ulang sebagai total bahan. Cari nama, pilih edisi, periksa takaran, lalu klik Gunakan daftar bahan. Semua nilai natrium dan sumber angka harus dilengkapi pengguna; hanya satuan gram atau mL yang eksplisit dapat disalin. Enam entri memerlukan telaah tambahan (wadi, mandai, dan pilihan bumbu Oseng Ujau pada masing-masing edisi) sehingga pemuatan otomatis ditahan; masih bisa dibaca sebagai contoh. Jangan mengubah garam pengawetan/fermentasi tanpa prosedur yang tervalidasi.
- File `assets/datasets/dayak-foods.json`, `assets/datasets/dayak-recipes.json` dan `dayak-catalog.js` tersedia lokal dan dicantumkan dalam daftar cache. Bahan, takaran dan profil diekstraksi dari tabel; tidak menyalin keseluruhan narasi dan cara memasak buku. Ketelitian transkripsi dan pemilihan padanan gizi masih harus ditelaah tenaga gizi.
- Database awal tetap 9.810 dan katalog produk tetap 9.266. Total 19.161 entri pangan/produk lintas sumber termasuk identitas pangan lokal, ditambah 75 contoh resep yang dihitung terpisah. Pencarian umum berisi 9.878 profil (9.810 + 68); identitas tanpa angka tersedia di panel pangan lokal.
- Paket hanya untuk pengujian lokal/terbatas. Pastikan hak penggunaan data dan foto sebelum publikasi. Pangan liar tidak boleh diidentifikasi untuk konsumsi hanya berdasarkan nama atau foto.

### Pembaruan kecerdasan pangan lokal alpha21

- Di **Daftar pangan**, pilih apakah ingin melihat semua entri, entri dengan angka natrium, entri yang belum memiliki angka natrium, atau entri nama saja. Cari variasi nama seperti kelakai/kalakai, bajey/bajei dan tampuyak/tempoyak. Edisi tetap terpisah.
- Buka **Rujukan tambahan dari tabel TKPI** untuk mencari 12 baris yang diperiksa secara visual pada PDF unggahan `TKPI Final 30April2018 Katalog.pdf`. Rujukan menampilkan kode, halaman, sumber tabel, angka dan basis 100 g bagian yang dapat dimakan. Rujukan ini adalah indeks terpisah, bukan tambahan hitungan pangan unik dan bukan pengganti angka buku. Tidak ada nilai yang diisikan otomatis. Contoh: DR165 Umbut rotan 8 mg berbeda dari DP055 Sayur umbut rotan 256 mg. GP055 Betok wadi, masakan hanya berlaku pada referensi tertentu, bukan semua hasil fermentasi.
- Di **Kurangi garam dalam resep**, pilih pencarian nama masakan atau nama bahan. Saring resep yang dapat dimuat atau yang memerlukan pemeriksaan khusus. Setelah memuat resep, buka rujukan di baris bahan jika tersedia, cocokkan identitas dan bentuk pangan, lalu pilih sumber. Isi sendiri angka natrium yang telah diperiksa. Jika satuan berubah, jumlah awal dan baru dikosongkan agar tidak terjadi perubahan satuan diam-diam. Nama yang diedit harus dicocokkan ulang.
- Rujukan terpilih dan keterbatasannya tercatat di [AUDIT_PANGAN_LOKAL_ALPHA21.md](docs/AUDIT_PANGAN_LOKAL_ALPHA21.md). Semua 85 entri pangan lokal, 75 resep, nilai asli, dan enam resep yang dibatasi tetap sama. Verifikasi transkripsi 12 baris tidak setara dengan validasi ilmiah independen.

## Katalog produk dan foto beranda

Alpha30 mengganti lima foto beranda dengan dokumentasi pribadi Yetti Wira Citerawati SY, S.Pd., S.Gz., M.Pd. sesuai kategori. Alpha31 menampilkan thumbnail full-bleed 4:3 dengan crop proporsional dan fokus masing-masing. Hero transparan memakai unggahan terbaru dan diperbesar melalui CSS tanpa stretch.

- Buka **04 Daftar pangan → Cari produk kemasan** (juga tersedia melalui Periksa foto & label serta Bandingkan makanan). Cari nama, merek, kategori atau barcode. Pilih Lihat detail untuk membaca komposisi dan indikasi sumber natrium.
- 9.266 barcode unik berasal dari CSV pengguna; 8.856 memiliki nama dan 1.551 memiliki komposisi. Semua nilai natrium tetap tidak diketahui. Sebagian entri bukan pangan atau tidak lengkap. Selalu cocokkan produk dengan kemasan aktual.
- Teruskan nama dan komposisi ke pemeriksaan label atau detektor bahan; masukkan sendiri angka dari label untuk kalkulator dan rencana makan. Pembanding dapat memilih nama produk A dan B berturut-turut, lalu isi kedua angka serta sumber; tidak ada angka yang diisi otomatis.
- Empat kartu aksi dan hero menggunakan lima foto dokumentasi pribadi terbaru, disimpan lokal dalam WebP. Kredit dan informasi hak penggunaan tampil melalui ikon informasi (hover, sentuhan atau keyboard). Tidak ada lisensi terbuka atau klaim dukungan merek. Lihat [PHOTO_CREDITS.md](PHOTO_CREDITS.md). Foto masuk cache PWA; uji native belum dilakukan. Kartu tetap berfungsi jika foto gagal dimuat.
- Database produk tersedia sebagai sepuluh bagian JSON dengan manifest dan dimuat saat katalog dibuka, bukan pada startup wajib. Converter opsional di `tools/convert_products.py` memerlukan CSV asli pengguna dan Python standar; tidak diperlukan untuk menjalankan aplikasi.

## Integrasi fungsi alpha12 yang dipertahankan

- Dari **Periksa foto & label**, **Hitung natrium**, **Hitung bahan dan porsi**, atau **Kurangi garam resep**, tekan **Rencanakan sebelum makan** untuk membawa hasil perhitungan ke rencana harian, atau **Siapkan catatan makan** untuk draf catatan. Draf berada di memori sesi dan tidak tersimpan tanpa tindakan pengguna. Nilai dari resep adalah untuk satu porsi. Jika angka sudah mewakili jumlah yang akan dimakan, gunakan jumlah sajian 1. Sumber pada draf gabungan diringkas sesuai batas kolom catatan lama (300 karakter).
- Periksa hasil, jumlah dan sumber. Perubahan input mewajibkan perhitungan ulang. Simpan catatan hanya setelah konsumsi aktual dikonfirmasi. Nilai tidak diketahui tetap kosong.
- Pencarian daftar pangan dan Hitung bahan dan porsi menerima istilah Indonesia terpilih (ayam/chicken, nasi/rice, kecap/soy sauce) dan toleransi satu edit pada kata tunggal jika tidak ada hasil langsung/alias. Nama asli, ID, sumber dan tanda telaah tidak diubah. Ini bantuan pencarian, bukan pencocokan otomatis atau terjemahan seluruh katalog.
- Pencarian teks label dapat menyarankan takaran saji gram/mL dan jumlah sajian per kemasan bila tertulis secara jelas. Pengguna tetap memilih dasar nilai natrium dan memeriksa label. OCR mandiri lintas-browser belum dibundel; alpha27 menambahkan telaah hasil foto terpisah.
- Rencana harian tidak menganggap hari tanpa catatan sebagai konsumsi nol. Proyeksi total dan selisih hanya diberikan jika data lengkap dikonfirmasi; simulasi separuh porsi dan pengurangan seperempat porsi menunjukkan perubahan natrium. Tidak ada diagnosis atau jaminan kesehatan.

## Dua belas modul

Nama berikut mengikuti menu antarmuka versi alpha29.

| No. | Menu | Kegunaan |
|---|---|---|
| 01 | Periksa foto & label | Menampilkan foto, membaca teks jika didukung, memasukkan informasi label dan memeriksa data hasil AI opsional. |
| 02 | Natrium tersembunyi | Mengenali istilah pada komposisi, misalnya garam, kecap, kaldu atau MSG; bukan mengukur kadar natrium setiap bahan. |
| 03 | Hitung natrium | Menghitung natrium sesuai angka referensi dan jumlah yang dikonsumsi. |
| 04 | Daftar pangan | Mencari referensi multisumber serta membuka fitur Hitung bahan dan porsi (Food Intelligence Engine). |
| 05 | Bandingkan makanan | Membandingkan pilihan pangan pada dasar pengukuran yang sebanding. |
| 06 | Kurangi garam resep | Menyimulasikan perubahan takaran bahan dan natrium resep. |
| 07 | Rencana natrium harian | Memperkirakan tambahan dan total asupan berdasarkan data yang dimasukkan. |
| 08 | Bumbu & rempah | Mengenali alternatif cita rasa melalui bahan bumbu dan rempah. |
| 09 | Catatan makan | Menyimpan catatan konsumsi pada perangkat pengguna. |
| 10 | Belajar & kuis gizi | Menjawab 30 soal benar/salah dengan penjelasan dan latihan ceritakan kembali. |
| 11 | Kebiasaan sehat keluarga | Membuat dan memantau target kebiasaan sederhana di rumah. |
| 12 | Evaluasi edukasi | Mencatat skor tes awal dan akhir menggunakan kode nonidentitas, melihat rekap, serta mengekspor CSV/JSON. |

Fitur tambahan: panduan penggunaan, 20 pertanyaan umum (FAQ), mode terang/gelap, cadangan dan pemulihan catatan, serta impor dataset tambahan opsional untuk pengelola.

### Contoh perhitungan

Jika label mencantumkan 500 mg natrium per 100 gram, maka 50 gram pangan mengandung 250 mg natrium berdasarkan angka label tersebut. Pastikan jumlah yang dimakan dan dasar pengukuran sesuai. Perbandingan per sajian tidak boleh disamakan dengan per 100 gram tanpa penyesuaian yang benar.

## Analisis foto dan label

Menu Periksa foto & label menyediakan enam pilihan: pangan kemasan, minuman kemasan, makanan siap konsumsi, bahan mentah, bumbu dan penyedap, serta resep lengkap. Pengguna dapat memilih maksimal enam foto JPG, PNG atau WebP, masing-masing maksimal 10 MB.

- **Input langsung:** ketik informasi label atau daftar bahan, cari angka natrium dari teks, kemudian periksa dan konfirmasi hasilnya.
- **Pembacaan teks foto (OCR):** tersedia jika browser mendukung `TextDetector` atau aset Tesseract lokal yang kompatibel sudah disediakan. Paket ini hanya menyertakan [catatan vendor OCR](vendor/README.txt), bukan library, worker, WASM atau data bahasa Tesseract. OCR belum teruji sebagai fitur siap pakai lintas perangkat. Pilih satu hasil foto, gunakan teks tersebut, koreksi lalu cari angka natrium; tidak ada pengisian angka otomatis dari OCR.
- **Bantuan AI opsional:** salin instruksi AI dari aplikasi, gunakan layanan AI pilihan pengguna secara terpisah, dan masukkan hasil JSON sesuai kontrak SARING atau `santap-label-2`. Periksa seluruh hasil sebelum digunakan. Tidak ada API AI berbayar yang wajib dihubungkan ke SARING.

Foto hidangan tidak cukup untuk menentukan kadar natrium, berat porsi atau bumbu tersembunyi secara pasti. SARING belum memiliki model pengenal hidangan otomatis yang berjalan mandiri di browser. Gunakan data label, pencocokan pangan dan porsi yang dikonfirmasi pengguna.

### Hubungan dengan NutriBestie dan SANTAP

NutriBestie merupakan rujukan pengetahuan pangan dan pola ekstraksi informasi visual. SANTAP merupakan rujukan workflow aplikasi dan kontrak data label. SARING berdiri sendiri dengan mesin kalkulasi natrium dan fungsi pencegahan; pengguna tidak harus menjalankan NutriBestie atau SANTAP untuk memakai fitur dasar. Paket ini tidak menyertakan aplikasi SANTAP atau paket skills NutriBestie secara utuh.

## Database pangan bawaan

**Snapshot katalog: 2026-12-05.2.** Sebanyak 9.810 record referensi dari tujuh kelompok sumber disimpan dalam sembilan file JSON di dalam paket.

| Sumber | Record | Nilai natrium tersedia | Belum diketahui | Status |
|---|---:|---:|---:|---|
| Referensi awal SARING | 33 | 22 | 11 | Referensi awal |
| Canadian Nutrient File 2026 | 5.993 | 5.950 | 43 | Referensi Kanada |
| USDA Foundation Foods, 29 Oktober 2026 | 424 | 378 | 46 | Referensi AS |
| FDA buah dan hasil laut | 41 | 41 | 0 | Referensi AS |
| TKPI 2020 | 1.066 | 589 | 477 | Kandidat telaah |
| NutriSurvey Indonesia | 1.105 | 1.007 | 98 | Kandidat telaah |
| AndraFarm TKPI 2019 | 1.148 | 850 | 298 | Kandidat telaah |
| **Total** | **9.810** | **8.837** | **973** | **Lintas sumber** |

Jumlah tersebut bukan jumlah jenis pangan unik. Pangan yang sama dapat tercatat pada beberapa sumber. Nilai yang tersedia tidak berarti semuanya sudah tervalidasi ilmiah. Katalog berfokus pada referensi natrium, bukan seluruh zat gizi dari database asli. Katalog produk dari CSV tambahan dibundel terpisah; asal upstream belum dikonfirmasi.

### Cara kerja katalog

- `catalog.js` memuat data dasar dan delapan bagian tambahan, memeriksa jumlah record serta struktur data, lalu menggabungkannya untuk pencarian. Jika salah satu bagian tambahan gagal, aplikasi memberi peringatan dan memakai 33 record dasar apabila bagian dasar berhasil dimuat.
- `food-intelligence.js` membantu pencarian nama/kode, pemilihan sumber, penghitungan berat bersih melalui BDD (bagian yang dapat dimakan), referensi porsi dan penghitungan beberapa bahan. Porsi harus dikonfirmasi, bukan ditebak dari foto.
- TKPI, NutriSurvey dan AndraFarm tersedia untuk pencarian serta telaah. Data bertanda kandidat tidak digunakan secara otomatis dalam kalkulasi. Konflik identitas pangan, konversi sumber historis dan nilai yang belum pasti tetap perlu diperiksa.
- Nilai kosong dipertahankan sebagai `null`, bukan nol. Apabila bahan belum diketahui nilainya, subtotal yang diketahui tidak dianggap sebagai total lengkap.
- Data tambahan yang pernah diimpor tetap disimpan di perangkat. Jika ID-nya sama dengan katalog bawaan, hasil pencarian mengutamakan data bawaan tanpa menghapus catatan impor lama.

Baca [DATA_SOURCES.md](DATA_SOURCES.md) untuk atribusi, ketentuan penggunaan, batas validitas dan sumber asli. Data CNF berasal dari Health Canada; SARING bukan produk resmi atau bentuk dukungan Health Canada. Referensi luar negeri tidak otomatis mewakili semua pangan Indonesia.

## Desain dan aksesibilitas

Alpha18 mempertahankan tata letak Arang Oranye dari alpha16: beranda selebar area konten, navigasi atas, hero dengan gambar dokumentasi pribadi terbaru (alpha30), panel natrium harian, empat kartu fotografi dan kisi 12 modul. Menu kiri tetap tersedia di halaman modul. Kartu satu baris memakai warna yang seragam. Palet, Montserrat, logo dan footer dipertahankan. Angka harian berasal dari catatan, bukan angka contoh; catatan kosong, gagal dibaca dan angka belum diketahui dibedakan.

| Warna | Kode HEX | Peran visual |
|---|---|---|
| Oranye | `#FF5001` | Aksi utama, garis aksen dan status aktif |
| Abu-abu terang | `#EFEFEF` | Latar terang dan teks pada permukaan gelap |
| Abu-abu hangat | `#B3AEA8` | Ikon dan pembatas |
| Abu-abu grafit | `#646368` | Ikon dan garis pembeda |
| Charcoal | `#231F20` | Identitas, hero, footer dan teks mode terang |

Warna turunan digunakan untuk menjaga keterbacaan. Font utama Montserrat bobot 400–800 dimuat dari Google Fonts; jika tidak tersedia, font sistem menjadi cadangan. Tidak ada file font lokal di paket. Mode gelap merupakan default pengguna baru dan preferensi tema disimpan pada browser.

## Panduan dan FAQ

Panduan masyarakat terdiri dari 15 bagian dan 77 langkah, mencakup seluruh modul, penghitungan bahan dan porsi, pemulihan catatan serta pemecahan masalah. Petunjuk teknis pemasangan hosting ditempatkan di README, bukan dalam panduan masyarakat.

- [Panduan lengkap penggunaan](docs/PANDUAN.md)
- [20 pertanyaan umum dan jawabannya](docs/FAQ.md)
- [Catatan sumber pangan](DATA_SOURCES.md)
- [Riwayat versi](CHANGELOG.md)

## Instalasi untuk pengelola

### 1. Pengujian lokal atau terbatas (disarankan saat ini)

Ekstrak seluruh isi ZIP ke folder yang dilayani server HTTP lokal atau hosting uji dengan akses terbatas yang sah. Buka alamat server melalui browser, bukan dengan membuka `index.html` melalui `file://`, karena aplikasi menggunakan JavaScript modules dan pemuatan JSON. Gunakan HTTPS pada hosting; `localhost` umumnya dapat dipakai untuk pengujian service worker. Server statis yang sudah tersedia dapat digunakan tanpa proses build atau instalasi dependensi aplikasi.

Pastikan seluruh struktur folder tetap utuh. `index.html`, `app.js`, `catalog.js`, `style.css`, `sw.js` dan folder `assets/` harus berada pada tingkat root yang sama seperti isi ZIP. Buka menu **04 Daftar pangan** dan pastikan 9.810 dari 9.810 data bawaan berhasil dimuat. Coba pencarian `rice`, `chicken`, `nasi`, atau `terasi` dan periksa penanda sumber.

### 2. GitHub Pages (setelah izin publikasi terpenuhi)

> Paket lengkap ini belum dinyatakan layak untuk redistribusi publik. Repository privat tidak otomatis menjamin website GitHub Pages juga privat. Pastikan akses dan ketentuan penggunaan dataset terlebih dahulu.

1. Siapkan repository SARING yang berwenang digunakan. Ekstrak ZIP di komputer.
2. Pilih **Add file → Upload files**. Unggah seluruh isi paket ke root, termasuk `README.md`, `.nojekyll` dan subfolder `assets/`. Jangan mengunggah ZIP saja atau menghilangkan struktur subfolder.
3. Commit ke branch `main` jika itu branch yang digunakan repository.
4. Buka **Settings → Pages**, pilih **Deploy from a branch**, kemudian branch `main` dan folder `/ (root)`. Simpan.
5. Buka URL yang ditampilkan oleh GitHub setelah deployment berhasil. Contoh pola: `https://USERNAME.github.io/saring/` (bukan URL SARING yang telah diverifikasi).
6. Periksa versi, katalog dan tampilan kedua tema. Lakukan pengujian fungsi dasar sebelum memperluas akses.

### 3. Hosting alternatif

| Platform | Cara pemasangan yang diusulkan |
|---|---|
| Cloudflare Pages | Direct Upload atau integrasi GitHub; untuk proyek statis gunakan konfigurasi tanpa framework/build, direktori keluaran berisi root website. |
| InfinityFree | Ekstrak ZIP lalu unggah isi website ke web root domain, biasanya `htdocs`. Periksa HTTPS, tipe MIME JavaScript/JSON dan batas aset. |

Ketentuan akses dan redistribusi yang sama berlaku pada kedua alternatif. Kompatibilitas aktual ketiga hosting belum diuji pada alpha29. Tidak diperlukan PHP, MySQL, npm, akun pengguna SARING, atau API AI berbayar untuk menjalankan website statis.

## Struktur repository

```text
.
├── index.html                 # shell, navigasi dan footer
├── app.js                     # tampilan dan interaksi 12 modul
├── core.js                    # validasi dan kalkulasi natrium
├── catalog.js                 # pemuatan katalog multisumber
├── product-catalog.js          # katalog komposisi produk kemasan
├── food-intelligence.js       # identitas pangan, porsi dan BDD
├── preventive.js              # draf hasil, proyeksi lengkap dan saran label
├── converter.js              # konversi CSV/JSON lokal opsional
├── santap-adapter.js          # adapter santap-label-2
├── help-content.js            # panduan dan FAQ dalam aplikasi
├── style.css                  # tema dan kontras
├── manifest.webmanifest       # metadata PWA
├── sw.js                      # service worker dan cache
├── assets/
│   ├── foods.json             # 33 referensi awal
│   ├── datasets/              # delapan file JSON tambahan
│   ├── products/              # manifest dan 10 JSON produk
│   ├── photos/                # empat foto kegiatan + satu gambar hero WebP
│   ├── icon.svg
│   ├── icon-192.png
│   └── icon-512.png
├── vendor/README.txt         # catatan OCR; aset belum dibundel
├── tools/                    # converter CSV produk
├── tests/                    # tes Node.js
├── docs/                     # panduan, checkpoint dan bukti tes
├── package.json               # konfigurasi ESM dan tes developer
├── DATA_SOURCES.md
├── PHOTO_CREDITS.md
├── CHANGELOG.md
├── README.md
└── .nojekyll
```

Paket lengkap memuat seluruh source, katalog, tes dan dokumentasi. Seluruh file data individual berukuran di bawah 1 MB. Aplikasi menggunakan HTML, CSS, JavaScript ES Modules, JSON, IndexedDB dan Service Worker, tanpa build step atau backend wajib.

## AKG Intelligence (alpha33)
Buka **07 Rencana natrium harian**, bagian **AKG Intelligence: natrium, kalium dan klor**. Pilih kelompok umur dan jenis kelamin pada Tabel 3 Permenkes 28/2019. Tersedia 21 baris dasar dan lima baris tambahan hamil/menyusui, masing-masing tiga mineral dalam mg/orang/hari. Tabel tambahan ditampilkan terpisah; +0 adalah tambahan nol, bukan kebutuhan nol. Bayi 0–5 bulan: catatan sumber ASI eksklusif. Rentang 65–80/80+ dipertahankan sebagaimana sumber; tidak dipetakan otomatis. Tidak ada profil tersimpan, diagnosis, atau penggantian acuan WHO 2.000 mg pada mesin rencana. Anak 2–15 tahun membutuhkan penyesuaian acuan WHO berdasarkan energi; alat ini tidak menghitungnya. AKG bukan ALG atau batas maksimum. Jangan gunakan kalium untuk menentukan suplementasi/penggantian garam sendiri. Rujukan regulasi tersedia di DATA_SOURCES.md. Tabel vitamin dan zat gizi lainnya belum didigitalkan. Referensi ALG/ING BPOM 10/2026 tersedia pada modul 01 (lihat alpha34).

## Pengujian dan status rilis

Kerangka POLKESRAYA AI ENGINEERING | Chat Edition v2.1-alpha1. Alpha18 menambah pangan dan contoh resep lokal, serta mengganti foto Catat Makanan di atas alpha17. Alpha20 memperbaiki pembingkaian foto dan konsistensi versi. Alpha21 menambah audit data lokal, pencarian berdasarkan bahan, 12 rujukan tabel TKPI, dan pilihan sumber pada baris resep. Hero dan desain tetap.

Hasil pengujian kandidat RC2 tersedia di [TEST_REPORT.md](docs/TEST_REPORT.md), [log unit](docs/TEST_OUTPUT_RC2.txt), dan [checkpoint](docs/SARING_PROJECT_STATE.md). Bukti alpha29 dan sebelumnya adalah riwayat. Pengujian Node: `node --test tests/*.test.js`.

Status **ALPHA CANDIDATE**, bukan STABLE. OCR lengkap, atlas porsi standar terkalibrasi, validasi ilmiah dan pengujian native belum selesai. Tidak ada deployment publik.

## Pembaruan dan pemulihan

1. Buka **Sumber, privasi & cadangan** dan unduh cadangan data sebelum memperbarui website.
2. Gunakan seluruh isi ZIP kandidat untuk memperbarui lingkungan uji. Pertahankan alamat website yang sama agar penyimpanan lokal tetap dapat diakses.
3. Tutup seluruh tab SARING pada alamat tersebut, buka kembali, dan muat ulang. Periksa indikator versi `v1.0.0-rc2` dan jumlah 9.810 referensi awal dan katalog tambahan.
4. Uji mode terang/gelap, menu, input formulir, pencarian pangan, panduan, FAQ, footer, dan catatan lama.
5. Jika versi lama tetap muncul, pastikan deployment uji sudah selesai. Tutup semua tab dan PWA SARING, lalu buka kembali. Periksa footer v1.0.0-rc2. Pada Chrome/Edge DevTools > Application > Service Workers, pilih Update atau Unregister jika masih lama; muat ulang dengan Ctrl+Shift+R saat online. Jangan pilih Clear site data atau hapus IndexedDB. CSS index kini menggunakan URL berversi. Rollback: pulihkan paket alpha34 dan perbarui cache setelah backup.

Rollback alpha28 ke alpha27: ekspor cadangan alpha28 dan simpan terpisah. Alpha27 mengabaikan field challenge sehingga penulisan ulang pada versi lama dapat menghilangkan kemajuan tantangan. Pulihkan paket alpha27 dan cache pada lingkungan uji; jangan hapus IndexedDB tanpa backup. Rollback alpha27 ke alpha26: ekspor cadangan terlebih dahulu; pulihkan paket alpha26 dan cache pada lingkungan uji. Skema tidak berubah. Rollback alpha26 ke alpha25: ekspor cadangan dahulu; skema sama. Pulihkan paket asli alpha25 pada lingkungan uji dan perbarui cache. Jika kembali ke alpha24, ekspor cadangan alpha25 dan simpan terpisah karena alpha24 mengabaikan field menuPlans; perubahan lokal di alpha24 dapat menghilangkan rencana menu. Kembalikan paket `v0.7.6-alpha24` pada lingkungan uji dan perbarui cache. Jika kembali lebih jauh ke alpha23, catatan porsi juga berisiko hilang. Pemulihan melalui file cadangan mengganti seluruh catatan lokal setelah konfirmasi. Jangan commit file backup pengguna ke repository.

## Privasi dan batasan

- Catatan konsumsi, contoh porsi pribadi (termasuk foto opsional), target keluarga, kemajuan tantangan, rencana menu, skor edukasi dan dataset impor disimpan melalui IndexedDB di perangkat. Data tidak otomatis berpindah antara domain, browser atau perangkat.
- Foto yang diunggah untuk analisis digunakan sementara selama sesi aplikasi. Jika pengguna mengirimkannya sendiri ke layanan AI eksternal, kebijakan layanan tersebut berlaku.
- Google Fonts dapat menerima metadata jaringan biasa ketika font dimuat. SARING tidak mengirim catatan atau foto ke layanan font.
- File cadangan JSON tidak otomatis terenkripsi. Hindari memasukkan nama, NIK, diagnosis atau identitas peserta pada modul evaluasi edukasi. Skor kuis bukan instrumen penelitian yang telah diuji validitasnya.
- Acuan umum WHO untuk dewasa adalah kurang dari 2.000 mg natrium per hari (sekitar 5 g garam), bukan sasaran individual untuk seluruh kelompok umur dan kondisi kesehatan.
- Jangan menghitung dua kali natrium bahan tambahan yang telah tercakup pada angka natrium total produk. Hasil yang tidak lengkap tidak boleh dianggap rendah natrium.
- Gunakan rekomendasi tenaga kesehatan untuk kebutuhan diet individual, anak atau kondisi medis khusus.

Rujukan utama: [WHO Sodium Reduction](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction), materi Bijak Garam PERSAGI, serta sumber yang dirinci dalam [DATA_SOURCES.md](DATA_SOURCES.md).

### Ketentuan penggunaan

SARING dikembangkan untuk penggunaan gratis dan nonkomersial. Paket ini belum menetapkan lisensi open-source khusus untuk seluruh source aplikasi. Ketentuan masing-masing dataset tetap berlaku. Atribusi sumber tidak otomatis menggantikan izin redistribusi yang diperlukan.

## Pengembang

**Dikembangkan oleh:**

Deddy Eko Heryanto, S.T. (Pranata Komputer Ahli Muda)  
Yetti Wira Citerawati SY, S.Pd., S.Gz., M.Pd. (PLP Ahli Muda)  
**Poltekkes Kemenkes Palangka Raya**

[Website institusi](https://polkesraya.ac.id) · [Jurusan Gizi](https://gizi.polkesraya.ac.id) · [Perpustakaan](https://bibliotec.polkesraya.ac.id)

*SARING v1.0.0-rc2 · Saring Sebelum Memilih · 2026*

## Smart Label Intelligence (alpha34)
Pada modul 01 Periksa foto dan label, buka panel BPOM 10/2026. Pilih format label, kelompok ALG produk, basis per sajian/per kemasan dan angka Garam (Natrium) dalam mg, lalu konfirmasi. Persen ALG terpisah dari AKG individu dan acuan preventif WHO. Nol tercantum bukan bukti bebas natrium. Untuk simulasi Nutri-Level minuman, isi gula tanpa laktosa, natrium dan lemak per 100 mL siap konsumsi, jenis pemanis (termasuk ikutan) dan kategori yang benar. Pengecualian lemak hanya untuk susu plain yang memenuhi syarat. Hasil ditahan bila data tidak lengkap atau pemanis tidak sesuai. Simulasi edukasi bukan label resmi atau keputusan kepatuhan. Sepuluh contoh takaran saji bukan daftar lengkap. Tidak ada transfer otomatis ke catatan makan. Lihat docs/REGULATORY_SOURCE_TRACE_ALPHA34.md.

## RC1: tabel ALG dan sumber produk kemasan
Pada Periksa foto dan label pilih Tabel ALG lengkap (39 komponen, enam kelompok, Lampiran III halaman 55–56). Nilai tidak ditetapkan bukan nol; batas kolesterol bukan penyebut persentase. Mesin persentase natrium dan AKG tiga mineral tetap sama. Pada Cari produk kemasan buka Telaah data label tambahan untuk delapan rujukan dan telaah file JSON opsional. File hanya tersedia pada halaman aktif, tidak menimpa katalog, tidak disimpan ke catatan konsumsi. Lihat [petunjuk dan sumber](docs/PRODUCT_DATA_RC1.md). Paket tidak membawa angka natrium baru dari situs eksternal. AKG lengkap, seluruh takaran saji, Logo Pilihan Lebih Sehat, OCR mandiri masih ditunda. Jangan publikasikan paket sebelum hak dan validasi ahli/native selesai.

## Riwayat RC3: Database hasil Harvester (telaah lokal)
Mode Tenaga Kesehatan > Cari produk kemasan > Database hasil Harvester. Pilih JSON staging yang diberikan terpisah, telaah dan cari produk. Cocokkan dengan label sebelum simulasi. Data tidak mengganti katalog/diari, tidak disimpan setelah berpindah halaman. Jangan unggah data staging ke repo publik. Lihat docs/HARVEST_DATA_RC3.md. RC3 adalah baseline historis. Mekanisme RC4 menggantikannya seperti dijelaskan di bawah.

## RC4: Pencarian data tambahan dan draf kalkulator
1. Untuk pembaruan dari RC3 asli, cadangkan catatan SARING dan timpa file sesuai struktur ZIP UPDATE pada lingkungan uji. Jangan hapus site data. Tutup tab lama dan muat ulang saat online; pastikan footer v1.0.0-rc4.
2. Buka Bijak Berbelanja / Cari Produk Kemasan, lalu Cari informasi natrium tambahan. Pada mode Masyarakat, buka bagian Muat file data lokal.
3. Pilih file staging `SARING-OFF-Indonesia-1458-kandidat-staging.json`, klik Muat data. Ulangi untuk `SARING-Harvest-328-staging.json`. Kedua file disediakan terpisah dari ZIP aplikasi, hanya untuk telaah lokal. Tidak menerima CSV mentah, file Shelfpedia atau skema lain.
4. Cari nama, merek atau barcode. Data bawaan dan tambahan tetap tampil terpisah. Nama mirip tidak dianggap produk identik; data Harvester tidak punya barcode.
5. Buka kandidat, cocokkan label asli termasuk kondisi produk. Untuk OFF pilih angka yang sama dengan label, tentukan g/mL; jika basis per sajian isi ukuran sajian yang benar. Untuk angka per 100 g/mL, ukuran acuan 100, bukan ukuran sajian konsumen. Jangan tebak basis. Jika ada flag konflik atau label berbeda, isi manual dari label.
6. Isi jumlah dan konfirmasi untuk simulasi, atau Buka kalkulator dengan draf. Kalkulator menerima draf acuan, bukan catatan konsumsi; periksa dan konfirmasi kembali sebelum menghitung.
7. Data tambahan tersedia sepanjang tab/sesi aplikasi, termasuk setelah pindah menu atau mode. Reload/tab ditutup menghapus data tambahan. Kosongkan data tambahan untuk menghapusnya dari sesi. File gagal tidak mengganti data sebelumnya. Pilihan mode dan penyimpanan catatan lama tidak berubah.

Rollback: cadangkan catatan; tutup tab aplikasi; kembalikan seluruh file RC3 asli (gunakan snapshot/repo terverifikasi), termasuk version/cache, hapus hanya file tambahan RC4 dari deployment uji bila diperlukan. Jangan menghapus IndexedDB/site data. RC4 tetap kandidat uji terbatas, tidak ada izin publikasi atau STABLE. Lihat docs/TEST_REPORT.md dan docs/SARING_SCOPE_RC4.md.

## RC11 - Scientific & User Validation (uji terbatas)
RC11 memperketat validasi AI pribadi agar angka gizi dan takaran dari foto tanpa label tidak ikut terimpor. Penggunaan tanpa API tetap sama; tekan Copy pada blok JSON, kembali ke SARING, tempel, periksa, konfirmasi. Lihat docs/SARING_RC11_PANDUAN.md dan laporan pengujian. Lab validasi terpisah untuk reviewer, bukan menu baru. Belum ada validasi ahli atau izin publikasi.
