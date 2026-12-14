# SARING RC6: Panduan NutriBestie Dual API gratis (uji terbatas)
14 Desember 2026. Paket RC6 terdiri dari aplikasi web FULL dan Worker terpisah. Tidak perlu CLI, Node, database server atau paket API berbayar untuk instalasi dashboard. API dan Worker belum diaktifkan untuk Anda. Nama menu layanan dapat berubah. Jangan publikasi aplikasi/dataset yang haknya belum dipastikan.

## 1. Arsitektur dan prinsip biaya
SARING (browser, staging HTTPS) -> Cloudflare Worker (token akses uji) -> Google Gemini API atau OpenRouter Free. Gemini utama: `gemini-3.5-flash-lite`. OpenRouter: `openrouter/free` (memilih model gratis yang mendukung input). Otomatis memakai Gemini dahulu, lalu OpenRouter hanya jika kuota, gangguan jaringan/server atau secret Gemini belum ada. Tidak ada pengiriman paralel, tidak ada paid-model fallback. HTTP 401/403 provider, penolakan keselamatan dan JSON rusak tidak dipindahkan otomatis. Pilih provider manual jika perlu. Google model juga punya harga berbayar: wajib pilih proyek Free Tier, jangan tautkan billing/aktifkan paid tier. Worker tidak dapat membuktikan status billing akun. OpenRouter: jangan isi kredit/aktifkan model berbayar. Free tier tidak dijamin tersedia atau tak terbatas. Baca kebijakan privasi kedua pihak; gunakan foto label tanpa identitas, bukan data pasien. Google free tier dapat menggunakan data untuk meningkatkan produk; OpenRouter meneruskan input ke model pihak ketiga. Uji koneksi memakai teks sintetis dan mengonsumsi kuota.

## 2. Buat Gemini API key
1. Buka https://aistudio.google.com/apikey dan login akun Google pribadi/berizin.
2. Buka Dashboard > Projects (buat proyek tersendiri bernama SARING-NutriBestie jika belum ada). Pilih proyek Free Tier. Jangan memilih proyek yang memiliki Cloud Billing aktif. Jika diminta verifikasi akun/perangkat, selesaikan prosedur resmi. Jangan aktifkan penagihan untuk sekadar mencoba.
3. API Keys > Create API key > pilih proyek tersebut. Salin key ke password manager untuk sementara. Jika ada pilihan tipe, gunakan auth key baru yang terbatas pada Gemini API. Jangan kirim key via chat, email, GitHub, screenshot, maupun file konfigurasi publik.
4. Periksa https://aistudio.google.com/usage dan dashboard rate limits, serta https://ai.google.dev/gemini-api/docs/pricing. Pastikan model `gemini-3.5-flash-lite` tersedia pada Free Tier proyek Anda. Kuota tergantung proyek. Jika akses Free Tier tidak diberikan, jangan aktifkan paid tier; gunakan OpenRouter manual.

## 3. Buat OpenRouter API key
1. Buka https://openrouter.ai/ dan login/daftar.
2. Buka https://openrouter.ai/settings/keys (dapat dialihkan ke Workspace > Keys). Pilih Create Key. Nama `SARING-NutriBestie`. Salin key ke password manager. Jangan tambah kredit; apabila ada pengaturan limit yang jelas, atur agar sesuai uji terbatas. Jangan mengandalkan angka limit 0 sebagai jaminan tanpa membaca UI karena semantik dapat berubah.
3. Lihat https://openrouter.ai/openrouter/free dan https://openrouter.ai/collections/free-models. Gateway hanya meminta `openrouter/free`, bukan `openrouter/auto`. Tidak perlu menetapkan daftar model satu per satu. Pada dokumentasi yang diperiksa, free variant tanpa pembelian kredit: maksimal 20 permintaan/menit dan 50/hari gabungan, termasuk percobaan gagal; kuota dapat berubah.
4. Tinjau pengaturan privasi akun dan kebijakan tiap penyedia. Mode otomatis dapat mengirim foto yang sama ke kedua layanan, satu demi satu apabila gagal sementara. Bila tidak setuju dengan salah satu layanan, pilih manual layanan lain atau gunakan OCR lokal.

## 4. Buat gateway Worker gratis melalui dashboard (tidak perlu terminal)
1. Buka https://dash.cloudflare.com/ dan buat akun/login. Pilih paket Workers Free; jangan pilih paket berbayar atau fitur berbayar. Workers & Pages > Create application / Create Worker > template Hello World/Start with Hello World, beri nama misalnya `saring-nutribestie`, lalu Deploy template. Nama tombol mungkin berbeda.
2. Buka Worker yang dibuat > Edit code. Buka file `SARING_RC6_GATEWAY_WORKER.mjs` dengan editor teks (Notepad/VS Code), salin seluruh isinya, ganti seluruh kode template Worker. Jangan menulis nilai API key di kode. Save/Deploy. Kode gagal tertutup jika origin atau token belum disetel.
3. Worker > Settings > Variables and Secrets > Add. Buat 4 binding PERSIS seperti berikut. Secret menggunakan Type Secret, bukan Text, selain ALLOWED_ORIGIN:

| Nama | Tipe | Nilai |
|---|---|---|
| GEMINI_API_KEY | Secret | key Google yang dibuat pada langkah 2 |
| OPENROUTER_API_KEY | Secret | key OpenRouter langkah 3 |
| SARING_ACCESS_TOKEN | Secret | token acak unik 32–256 karakter tanpa spasi, buat lewat password generator/password manager, minimal 32 karakter acak |
| ALLOWED_ORIGIN | Text | origin staging HTTPS yang benar, misalnya `https://contoh-staging.example.org`, tanpa path, slash akhir atau tanda kutip |

Jika URL staging berbentuk `https://nama.github.io/saring/`, origin adalah `https://nama.github.io`, bukan URL dengan `/saring/`. Hanya satu origin diizinkan versi ini. Gunakan staging berizin dan tertutup, bukan repository publik dengan dataset yang belum berizin. CORS bukan pengganti autentikasi; token tetap wajib. Jangan masukkan origin Worker sendiri jika aplikasi SARING ada di origin lain.
4. Save dan Deploy perubahan binding. Salin URL `https://nama-worker.subdomain.workers.dev` dari Overview/Visit. Pastikan worker route aktif. Tidak perlu menyambungkan domain kustom. Membuka URL ini langsung di tab akan ditolak (origin/token tidak ada), itu perilaku yang diharapkan. Jangan gunakan fitur logging/observability yang menyimpan body/header rahasia; nonaktifkan log request sensitif bila tersedia. Kode tidak mencatat key, foto, atau hasil, tetapi platform dan provider mempunyai kebijakan sendiri.
5. Token akses adalah rahasia setara akses kuota, bukan API key Google/OpenRouter. Simpan sendiri, jangan bagikan ke publik. Belum ada login per pengguna maupun rate limiting terdistribusi; gunakan untuk pilot kecil. Kuota provider tetap berlaku. Token dapat dirotasi dari dashboard jika bocor. Jangan membuka akses publik tanpa kontrol akses/rate limiting tambahan.

## 5. Pasang SARING RC6
1. Cadangkan aplikasi RC5 dan ekspor cadangan JSON dari Sumber, privasi & cadangan. Simpan offline di tempat aman, bukan GitHub. Simpan juga database resep lokal terpisah.
2. Ekstrak paket FULL RC6 ke staging HTTPS tertutup; jangan menimpa produksi dan jangan mencampur file RC5 dengan RC6. Tidak perlu memasang UPDATE sebelumnya. Tutup tab lama agar service worker lama dapat berakhir, buka staging kembali. Verifikasi versi footer RC6. Jangan hapus IndexedDB tanpa backup. Jika cache lama masih tampil, cek tab lain, DevTools Application > Service Workers untuk staging saja, update/reload. Browser tidak menjamin pergantian versi atomik.
3. Buka **Periksa foto & label** > **NutriBestie AI · Gemini & OpenRouter (uji terbatas)**. Isi alamat Worker, isi `SARING_ACCESS_TOKEN` (bukan kedua key), pilih mode Otomatis. Klik Simpan untuk sesi ini. Pengaturan hanya ada di memori halaman, tidak disimpan oleh modul ke localStorage, sessionStorage atau backup; reload menghilangkannya. Browser/password manager dapat memiliki perilaku sendiri. Jangan simpan token di komputer umum.
4. Klik Tes Gemini. Tunggu hasil status. Klik Tes OpenRouter. Tes berhasil berarti ada respons sintetis yang cocok, bukan jaminan akurasi vision atau kuota di masa depan. Jika salah satu gagal, pilih provider yang berhasil dan periksa pengaturan yang lain.
5. Foto label produk yang tidak memiliki identitas pribadi. Pilih mode 1 (pangan kemasan), 2 (minuman), atau 5 (bumbu). Pilih file JPG/PNG/WebP maksimal 10 MB; jika beberapa foto, tentukan satu foto yang jelas pada pilihan foto. Foto dikompresi menjadi JPEG panjang sisi maksimal 1800 px; potong area label sebelum upload agar tulisan tetap jelas.
6. Centang persetujuan pengiriman foto. Klik Baca foto dengan NutriBestie. Status menampilkan provider/model aktual yang dilaporkan gateway. Auto: jika Gemini gagal sementara, Worker mencoba OpenRouter sekali; permintaan dapat memerlukan waktu lebih lama. Mode 3/4/6 hanya menghasilkan kandidat nama/bahan, seluruh angka nutrisi/basis/porsi diset null. Foto saja tidak mengukur natrium.
7. Draf JSON masuk ke Bantuan AI, bukan langsung ke kalkulator atau catatan. Klik Periksa data AI setelah menelaah draf. Bandingkan dengan label asli: nama, angka, satuan mg, dasar per sajian/per 100g/per 100mL, takaran, jumlah sajian dan komposisi. Basis per kemasan tidak otomatis didukung. Unknown = null, bukan nol. Koreksi manual, isi porsi, centang konfirmasi, lalu Hitung. Tidak ada simpan otomatis. OCR/manual lama tetap tersedia tanpa API.
8. Klik Hapus pengaturan jika selesai, atau muat ulang. Tombol Batalkan membatalkan di sisi browser; request yang sudah sampai server mungkin tetap memakai kuota. Jangan menyamakan tes API sukses dengan validasi ilmiah.

## 6. Troubleshooting
| Gejala | Tindakan |
|---|---|
| Gateway tidak dapat dihubungi | Cek internet, URL workers.dev HTTPS, Worker deploy aktif, ALLOWED_ORIGIN persis origin staging. |
| Token akses salah | Cocokkan secret SARING_ACCESS_TOKEN dan input; jangan memakai API key provider sebagai token. |
| Akses API ditolak | Periksa binding secret, project eligibility/free tier, key dicabut/tidak valid, model availability. Tidak otomatis fallback pada 401/403; pilih OpenRouter manual jika Gemini tidak tersedia. |
| Kuota habis / 429 | Tunggu reset kuota, mode Otomatis akan mencoba cadangan sekali. Jangan membuat banyak akun untuk mengakali batas. |
| Penyedia tidak tersedia / timeout | Coba manual nanti; jangan klik berkali-kali. |
| Format AI tidak valid / penolakan | Potong foto, periksa label manual; tidak ada fallback otomatis untuk penolakan/format rusak. |
| Tidak ada angka natrium | Bisa tidak terbaca, tidak dicantumkan, basis tidak jelas, atau mode hidangan. Jangan isi nol. |
| Tombol belum muncul | Verifikasi paket RC6 lengkap, cache versi, koneksi, menu Periksa foto & label, buka panel NutriBestie. |

## 7. UAT dan rollback
Uji staging manual: dua tes koneksi, foto sintetis/label jelas pada kedua provider, auto, foto tanpa persetujuan (harus ditolak), token salah, error 429 jika benar terjadi, mode hidangan (angka null), label per kemasan, ganti foto sebelum respons, batal, kedua tema, mobile/desktop, OCR manual dan fitur resep Nusantara, ekspor/restore backup, offline. Catat status dan waktu tanpa key atau data pribadi. Jangan mensimulasikan error dengan menghabiskan kuota. Matikan Worker/delete binding jika ingin berhenti. Pulihkan paket RC5 FULL, tutup tab, perbarui cache staging dan periksa catatan. Tidak ada migrasi data dalam RC6. Rotasi key/token jika diduga bocor. Hak redistribusi dan validasi ahli tetap menjadi gate terpisah.

## Referensi resmi (diperiksa 14 Desember 2026)
- https://ai.google.dev/gemini-api/docs/api-key
- https://ai.google.dev/gemini-api/docs/pricing
- https://ai.google.dev/gemini-api/docs/rate-limits
- https://openrouter.ai/openrouter/free
- https://openrouter.ai/collections/free-models
- https://developers.cloudflare.com/workers/get-started/dashboard/
- https://developers.cloudflare.com/workers/configuration/secrets/
- https://developers.cloudflare.com/workers/platform/limits/
