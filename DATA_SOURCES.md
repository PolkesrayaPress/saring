# RC11.2: Katalog Resep Nusantara (staging terbatas)
Katalog otomatis `assets/datasets/nusantara-recipes.json` merupakan turunan dari `SARING_RESEP_NUSANTARA_REVIEW.json` (SHA256 47b4a1d677c0cf169f81d0dc2909e4cf8440cb81b21c8e9aff3315774defdf55). 376 kandidat dari 10 dokumen; 3.258 fragmen bahan pada 308 entri; 68 tanpa rincian. Semua bidang angka gizi dan nilai natrium sumber dikosongkan; porsi tercatat hanya sebagai referensi. Sumber, halaman dan status PENDING/UNVERIFIED dipertahankan. Tidak ada izin redistribusi atau validasi ilmiah baru. Jangan publikasikan aset ini atau paket FULL/UPDATE sebelum hak penggunaan diverifikasi. Informasi RC5 di bawah merupakan riwayat, bukan alur pengguna aktif.


## RC5: Referensi resep Nusantara (telaah lokal)
- Di menu Masak lebih sehat / Kurangi garam resep, buka Referensi resep Nusantara. Impor `SARING_RESEP_NUSANTARA_REVIEW.json` yang dikirim terpisah. 376 entri kandidat, 10 sumber, termasuk 68 varian Progas dari 34 menu. Tidak ada data resep baru yang dibundel ke aplikasi.
- Cari berdasarkan nama/bahan, sumber dan kelompok sasaran. Angka natrium mentah tanpa satuan tetap tidak terverifikasi; semua `sodium_mg` null. Bahan mungkin tidak lengkap, nilai gizi lain perlu telaah. Tidak ada pemindahan angka atau bahan ke kalkulator.
- Pasang hanya pada salinan lengkap RC4 yang sudah berjalan: backup file dan catatan, tutup tab, timpa anggota UPDATE RC5 sesuai path. Jangan mengekstrak UPDATE ini sebagai aplikasi mandiri. Uji staging, kedua mode, impor, hapus sesi, fungsi lama dan cache. Rollback dengan memulihkan seluruh RC4 termasuk file service worker dan cache setelah backup; hapus file baru recipe-review.js dan tests/recipe-review-rc5.test.js bila perlu.
- Kandidat uji lokal, bukan STABLE; full RC4 tidak tersedia di batch ini. Hak publikasi belum dikonfirmasi. Jangan unggah JSON resep ke repo publik.

# Sumber database SARING

Katalog `2026-12-05.2` adalah snapshot referensi natrium, bukan hasil pengujian laboratorium SARING. Nilai tidak diketahui tetap `null`; nol FDA dapat merupakan pembulatan. Referensi Kanada dan AS tidak otomatis cocok dengan produk atau resep Indonesia. Konfirmasikan identitas, jenis pengolahan, basis dan porsi.

| Sumber | Record | Natrium diketahui | Keterangan |
|---|---:|---:|---|
| Referensi awal SARING | 33 | 22 | FDA sayur mentah, komposisi kimia dan entri belum terverifikasi |
| Canadian Nutrient File 2026 | 5.993 | 5.950 | Nutrient 307, mg per 100 g BDD |
| USDA Foundation Foods 2026-10-29 | 424 | 378 | Nutrient 1093, mg per 100 g |
| FDA buah dan hasil laut | 41 | 41 | Konversi tabel per sajian menjadi per 100 g, pembulatan sumber dipertahankan |
| TKPI 2020 | 1.066 | 589 | 477 null; kandidat telaah |
| NutriSurvey Indonesia | 1.105 | 1.007 | 98 null; kandidat telaah |
| AndraFarm TKPI 2019 | 1.148 | 850 | 298 null; kandidat telaah |
| Total | 9.810 | 8.837 | 973 nilai kosong; bukan jumlah jenis pangan unik |

## Atribusi dan ketentuan

**Canadian Nutrient File, Health Canada, 2026.** [Dataset](https://open.canada.ca/data/en/dataset/1b6139bd-ed7e-4043-bc28-ff00e10f3109). Copyright Guidelines for the Canadian Nutrient File, database structure and file content description 2026, p. 25: database dapat digunakan untuk tujuan komersial dan nonkomersial tanpa izin tambahan; nilai zat gizi tidak boleh dimodifikasi (konversi porsi diperbolehkan). SARING mengemas subset natrium dengan nama dan kode sumber; 5.993 nilai diperiksa ulang terhadap arsip CSV asli dan tidak ada perbedaan numerik. CNF disediakan sebagaimana adanya, tanpa jaminan termasuk keakuratan, kelayakan niaga atau kesesuaian tujuan tertentu. SARING bukan versi resmi CNF, bukan afiliasi atau dukungan Health Canada. CNF adalah referensi, bukan nasihat medis.

**USDA FoodData Central, Foundation Foods** ([data](https://fdc.nal.usda.gov/download-datasets/), [ketentuan](https://fdc.nal.usda.gov/api-guide/)). Data FDC berada dalam public domain. 

**U.S. FDA** ([sayur](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-raw-vegetables), [buah](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/raw-fruits-poster-text-version-accessible-version), [hasil laut](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-cooked-seafood-purchased-raw), [kebijakan](https://www.fda.gov/about-fda/about-website/website-policies)). Data pemerintah AS yang tidak dinyatakan sebaliknya tersedia untuk penggunaan ulang. Konversi per 100 g oleh SARING, bukan label resmi FDA. Nama/ID, sumber, basis, status dan catatan disimpan per record. Tidak ada klaim dukungan regulator.

## Dataset Indonesia untuk telaah
- TKPI 2020: [Kemenkes](https://repository.kemkes.go.id/book/668), hasil rekonsiliasi unggahan batch 0.3. Hanya 589 angka cocok konservatif; 477 nilai ditahan/null. Identitas dan kode antar sumber tidak otomatis ekuivalen.
- NutriSurvey: [database negara](https://www.nutrisurvey.de/databases.htm) dan [ketentuan program](https://www.nutrisurvey.de/nbs.htm). Pemetaan biner belum dikonfirmasi melalui ekspor native; 98 nol ambigu tetap null. Program gratis nonkomersial tidak dengan sendirinya memberikan hak redistribusi dataset.
- AndraFarm: [tabel TKPI](https://m.andrafarm.com/_andra.php?_i=daftar-tkpi). Atribusi per record. Akses situs untuk pemeriksaan ulang ketentuan pada batch ini tidak berhasil. Sumber primer belum diverifikasi.
Ketiga snapshot data dipertahankan byte-for-byte dari batch sebelumnya. Katalog review dapat ditelusuri, namun nilai kandidat tidak dipakai otomatis oleh kalkulator, resep, atau Food Intelligence Engine. Paket ini untuk uji lokal/terbatas; hak redistribusi belum dipastikan. Jangan publikasikan dataset ini sebelum haknya jelas. Open Food Facts dan registry seluruh zat gizi belum dibundel.

## Katalog produk kemasan (alpha13)

Sumber: `produk_indonesia.csv`, unggahan pengguna. 9.266 baris dengan barcode unik sebagai string, 8.856 nama tersedia, 1.551 komposisi tersedia, 7.715 tanpa komposisi; seluruh angka natrium tidak tersedia. Katalog tidak digabungkan dengan 9.810 referensi natrium. Asal upstream (termasuk kemungkinan Open Food Facts), versi asli, ketentuan penggunaan dan hak redistribusi belum terkonfirmasi. Tidak semua entri adalah pangan, dan barcode belum diperiksa checksum GTIN. Nama dan komposisi dipilih dari entri bahasa Indonesia, main, Inggris atau bahasa lain yang tersedia; tag HTML dibuang, spasi dinormalisasi; tidak mengarang terjemahan. Nutri-Score tidak digunakan untuk menentukan kadar natrium. Deteksi istilah komposisi bersifat indikatif, bukan pengukuran jumlah. `assets/products/manifest.json` mencatat SHA-256 CSV dan sepuluh bagian JSON. Converter `tools/convert_products.py` menggunakan CSV asli pengguna. Paket lokal saja, tidak untuk publikasi sampai hak dataset dipastikan.

## Alpha18: katalog Dayak
- Warisan Pangan Dayak Kalimantan Tengah: 51 Resep dan Profil Gizi (Yetti Wira Citerawati SY dan Anisa Silvianti, naskah 2026), Bab III–IV.
- Dari Huma ke Dapur: Filosofi dan Cita Rasa Masakan Khas Dayak Kalimantan Tengah (penulis sama, Polkesraya Press, 2025, E-ISBN 978-623-89899-0-4), Bab resep dan bahan lokal.
- 85 entri pangan (68 profil, 17 identitas); 75 entri contoh resep; varian edisi disimpan terpisah. Tabel/halaman dan basis sumber disimpan pada record. Nilai gizi adalah angka yang dilaporkan sumber, tidak diverifikasi ilmiah; padanan dan data kosong dipertahankan. Tidak menyalin narasi buku atau mengimpor dokumen asli ke aplikasi. Izin redistribusi belum dikonfirmasi.

## Alpha21: indeks rujukan TKPI terpilih
`local-intelligence.js` memuat 12 baris yang disalin dari PDF unggahan `TKPI Final 30April2018 Katalog.pdf`, diperiksa terhadap kolom NATRIUM (mg per 100 g BDD) pada hasil render halaman. Tidak dimasukkan kembali ke katalog utama untuk menghindari duplikasi, tidak mengganti angka buku, tidak dipakai otomatis. Lihat `docs/AUDIT_PANGAN_LOKAL_ALPHA21.md`. Hak redistribusi masih perlu dipastikan.

## Alpha22: Metadata atlas visual
Foto hanya aset edukasi terpisah. Tidak menambah atau mengubah nilai natrium maupun profil gizi; identitas berdasarkan judul/keterangan dokumen. Hak publikasi belum dikonfirmasi.

## Referensi AKG nasional (alpha33)
Permenkes 28/2019, Lampiran I Tabel 3 hlm. 12–14; PDF unggahan 34 halaman SHA-256 `ddb5569c943fe9f18356f7483398e983b61c64b05d1804c4dd5c949373f9b03b`. [JDIH Kemenkes](https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-28-tahun-2019), status berlaku diperiksa 10 Desember 2026; [salinan resmi](https://jdih.kemkes.go.id/storage/documents/pdfs/2019permenkes028.pdf). 78 sel (26 baris × 3 mineral) ditranskripsi manual dari gambar tabel dan dicocokkan dengan tampilan resmi; belum validasi ahli independen. Basis mg/orang/hari. Referensi terpisah, tidak menambah jumlah entri pangan. [WHO sodium reduction](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction): batas preventif dewasa berbeda dari AKG. [PerBPOM 10/2026](https://peraturan.bpk.go.id/Details/357840/peraturan-bpom-no-10-tahun-2026-informasi-nilai-gizi-pada-label-pangan-olahan) berlaku 17 Juni 2026 dan mencabut Perka 9/2016, PerBPOM 16/2020 dan 26/2021; audit ALG/ING terpisah, tidak ada angka ALG baru pada batch ini.

## PerBPOM 10/2026 (alpha34)
Sumber: PDF unggahan Per BPOM Nomor 10 Tahun 2026.pdf, 73 halaman, SHA256 `069a48d3055ae0328f22922b6d990a82a7ebba3ec3cea4bc40c8fc70054de7bc`. Pasal 8–12, 20, 27–29, 31–34; Lampiran I hlm. 15–18, II contoh hlm. 33–53, III hlm. 55, V hlm. 66, VI hlm. 67. Metadata resmi JDIH BPOM: diundangkan 17 Juni 2026, BN 394; PDF unggahan mempunyai placeholder pada halaman pengundangan sehingga tanggal dikonfirmasi dari metadata, bukan kesamaan byte dengan PDF resmi. PDF tidak dibundel. Rujukan dan batas cakupan: docs/REGULATORY_SOURCE_TRACE_ALPHA34.md.

## RC1: ALG lengkap dan katalog produk
BPOM 10/2026 Lampiran III hlm 55–56: 39 baris × 6 kelompok, 234 sel termasuk dash/inequality/zero. Read-only reference; no new dietary target. Rujukan data kemasan dan batas lisensi: [PRODUCT_DATA_RC1.md](docs/PRODUCT_DATA_RC1.md). Tidak ada data website tambahan yang dibundel.

## RC2: sumber kalkulator dan edukasi
- MODIFIKASI RESEP MASAKAN BIJAK GARAM.docx, hlm. 1–3: skenario ilustratif Juhu 10 g garam per 1 L, substitusi 30%, angka sumber 3.900→3.090 mg dengan pembulatan 390/120. Teks hlm. 2 salah satuan 10.000 gram; konteks 10.000 mg. RC2 menggunakan 393/123 mg/g sesuai Materi 1 PERSAGI hlm. 7; hasil 3.930→3.120 mg; selisih 810 mg. Skenario 40% dihitung, bukan hasil lab. Bahan lain dan porsi belum diketahui.
- Materi 1 PERSAGI hlm. 12–14: hasil laboratorium 8 dari 9 turun, ikan asam manis 373→393 mg; tidak menjamin rasa atau reduksi total. Materi 2 hlm. 9–13, 23: komunikasi dan teach-back; diadaptasi dengan teks ringkas, bukan materi utuh.
- CISDI materi tambahan 2026 Tabel 1.1 hlm. 4: sebagian kriteria natrium, basis sesuai jenis; draf Nutri-Level 2024 berbeda dari regulasi final BPOM 2026. Tidak mengimplementasikan model penuh.
- Yulianti dkk. 2026 DOI 10.20884/1.jgipas.2026.10.1.20045: statistik agregat, bukan data produk. WHO 2024 ISBN 9789240092013: tautan referensi, belum tabel terstruktur.
- Tidak membundel dokumen unggahan atau data scraping baru; status hak sumber existing tidak berubah.

## RC3: Gizipedia dan NilaiGizi.id
Hasil Harvester tanggal 11 Desember 2026 ditelaah sebagai data sekunder terpisah. Tidak ada data mentah atau staging dibundel di aplikasi; izin redistribusi tidak terverifikasi. Lihat docs/HARVEST_DATA_RC3.md. Jangan mengambil skor Nutri-Level pihak ketiga sebagai klasifikasi resmi. Tidak ada barcode pada batch ini.

## RC4: Overlay lokal
Sumber tambahan: staging OFF Indonesia (1.458 kandidat, ODbL-1.0 dinyatakan pada file; kewajiban lisensi distribusi perlu dipenuhi), Gizipedia (226) dan NilaiGizi.id (102). Ketiganya tidak dibundel. Shelfpedia tidak lagi ditargetkan sebagai sumber pengayaan terpisah karena turunan OFF; catatan historis tidak dihapus. Perbedaan entitas, basis, kondisi produk dan hak redistribusi tidak direkonsiliasi otomatis. Tidak ada promosi otomatis ke katalog bawaan. Audit angka struktur bukan validasi label, ilmiah atau hak pakai.
