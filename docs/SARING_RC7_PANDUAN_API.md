# Panduan SARING RC7 | NutriBestie Adaptive AI Gateway
Tanggal 14 Desember 2026. Kandidat uji terbatas, bukan rilis publik. RC7 menggunakan dua penyedia yang sama dengan RC6, bukan seluruh FreeLLMAPI. Tidak ada instalasi Node.js, Docker, CLI, VPS atau langganan tambahan untuk pemakaian dashboard Worker. Biaya API Rp0 adalah target, bukan garansi: kuota, kelayakan akun dan harga berubah. Jangan aktifkan billing Gemini; jangan membeli kredit OpenRouter untuk pilot ini. Jangan unggah key, token, foto pasien, wajah, rekam medis atau data identitas ke chat, source, log atau repo. Hak redistribusi data/foto SARING belum tuntas.

## 1. Siapkan akun dan kunci API
- Gemini: https://aistudio.google.com/apikey . Masuk akun Google, pilih Create API Key, pilih/buat proyek SARING-NutriBestie khusus. Pastikan proyek memiliki akses Free Tier dan penagihan tidak aktif. Cek https://aistudio.google.com/usage , https://ai.google.dev/gemini-api/docs/pricing dan https://ai.google.dev/gemini-api/docs/rate-limits . Model yang dipatok RC7: `gemini-3.5-flash-lite`. Jika model atau Free Tier ditolak, jangan mengaktifkan pembayaran hanya untuk melewati kendala; gunakan OpenRouter/manual. Simpan key di tempat aman.
- OpenRouter: https://openrouter.ai/settings/keys . Login, buat key bernama SARING-NutriBestie; bila alamat pengaturan berubah, buka menu Keys. Tidak perlu membeli kredit untuk model gratis. Model dipatok `openrouter/free`; lihat https://openrouter.ai/openrouter/free . Model aktual dapat berbeda antar-request dan kapasitas dapat habis. Jangan ganti ID dengan model berbayar.

## 2. Buat atau perbarui Worker pribadi
Jika RC6 sudah dipasang, gunakan Worker staging yang sama atau buat Worker staging RC7 terpisah agar rollback mudah. Cadangkan kode RC6 dan catat nama variabel (jangan ekspor rahasia ke file). Jika belum membuat, buka https://dash.cloudflare.com/ , pilih Workers & Pages > Create Application/Worker > Hello World > Deploy. Nama usulan `saring-nutribestie-rc7`. Buka Edit Code, hapus kode contoh, salin seluruh isi `SARING_RC7_GATEWAY_WORKER.mjs` (file terpisah, atau `worker.mjs` dalam paket gateway), simpan dan deploy hanya untuk uji staging. Jangan mengunggah file worker sebagai JavaScript statis di GitHub Pages. Menu dapat berbeda pada akun.

## 3. Settings > Variables and Secrets
Tambahkan/pastikan variabel berikut. Pilih Secret untuk kunci dan token, Text untuk pengaturan lain. Nama persis, case-sensitive.

| Nama | Jenis | Nilai |
|---|---|---|
| GEMINI_API_KEY | Secret | Key Google Anda |
| OPENROUTER_API_KEY | Secret | Key OpenRouter Anda |
| SARING_ACCESS_TOKEN | Secret | Token acak 32-256 karakter tanpa spasi, buat di password manager |
| ALLOWED_ORIGIN | Text | Origin HTTPS staging aktual, contoh `https://nama.github.io` tanpa path /saring/ dan tanpa slash akhir |
| GEMINI_FREE_TIER_CONFIRMED | Text | `true` hanya setelah memeriksa proyek tidak berbayar dan Free Tier tersedia; jika belum pasti isi `false` |
| GEMINI_ENABLED | Text opsional | `true` untuk aktif, `false` untuk nonaktif; jika tidak diisi dianggap aktif |
| OPENROUTER_ENABLED | Text opsional | `true` atau `false`; jika tidak diisi dianggap aktif |

Konfirmasi Gemini adalah pernyataan operator, bukan pemeriksaan billing otomatis. Jika salah atau billing kemudian aktif, biaya masih mungkin muncul. Periksa proyek secara berkala. Jangan mempublikasikan token. CORS bukan autentikasi; bearer token hanya untuk kelompok uji tepercaya. RC7 tidak mempunyai autentikasi individual atau pembatas kuota global. Batasi akses staging dan rotasi token jika bocor. Simpan/deploy konfigurasi. Salin URL `https://<worker>.<subdomain>.workers.dev` aktual; jangan memakai URL contoh.

## 4. Pasang aplikasi RC7 FULL
Cadangkan file RC6 dan ekspor data catatan pengguna melalui fitur backup existing (simpan privat). Tutup seluruh tab/PWA SARING versi lama. Ekstrak ZIP `SARING-v1.0.0-rc7-FULL-Uji-Terbatas.zip` ke salinan staging HTTPS dengan akses terbatas; root harus berisi index.html, app.js, sw.js dan assets/. Jangan menimpa produksi atau menerbitkan ke repo publik. Jangan hapus IndexedDB/storage tanpa backup. Pasang versi Worker RC7 bersama frontend RC7. Permintaan RC7 memiliki penanda protokol; Worker RC6 menolaknya sebelum meneruskan data. Worker RC7 juga menolak protokol lama. Muat ulang staging hingga versi di footer RC7; jika cache lama masih aktif, tutup tab lalu buka kembali setelah pemasangan service worker. Tidak ada migrasi schema. File JSON resep 376 entri sebelumnya tetap terpisah dan bersifat telaah lokal.

## 5. Pengaturan NutriBestie
Buka Periksa foto & label > NutriBestie AI · Adaptive Gateway (uji terbatas). Masukkan alamat Worker HTTPS dan token akses (bukan API key). Pilih mode Hemat (Otomatis), Gemini saja, atau OpenRouter Free saja. Tekan Simpan untuk sesi ini. Tidak ada penyimpanan permanen kredensial; pemuatan ulang menghapus sesi. Tekan Cek status konfigurasi: tidak memanggil penyedia, hanya memeriksa registry, secret tersedia atau tidak, konfirmasi Free Tier, status aktif, dan jeda lokal. Status siap bukan bukti koneksi atau kuota. Tekan Tes teks Gemini dan Tes teks OpenRouter secara terpisah; keduanya memakai kuota kecil dan hanya mengirim teks sintetis. Tes teks tidak membuktikan kemampuan membaca gambar. Setelah berhasil, uji foto label sintetis/tidak mengandung identitas pada tiap mode; pilih satu foto, centang persetujuan, tekan Baca foto dengan NutriBestie. Periksa hasil dari model yang dilaporkan (atau keterangan model aktual tidak dilaporkan). Buka Bantuan AI, Periksa data AI, cocokkan label asli termasuk basis per sajian/100 g/100 ml. Koreksi jika perlu. Draf tidak otomatis dihitung/disimpan. Natrium hidangan tidak boleh ditaksir dari foto. Jika mengganti foto atau penyedia/token/alamat, centang kembali. Pembatalan di perangkat tidak menarik kembali foto yang sudah terkirim.

## 6. Cara kerja dan troubleshooting
- Hemat: Gemini terlebih dahulu jika tersedia. Fallback maksimal satu kali ke OpenRouter pada 429, 5xx, timeout/network, atau penyedia utama tidak dikonfigurasi/dinonaktifkan/belum dikonfirmasi Free Tier/sedang cooldown. Tidak fallback otomatis pada 401/403 provider, penolakan keamanan, JSON invalid, atau permintaan tidak sah. Pilih penyedia manual jika dibutuhkan dan disetujui.
- 429: gateway mencatat jeda 60 detik secara default atau Retry-After yang valid (1 detik sampai 24 jam); 5xx/network 15 detik. Status dan jeda hanya berlaku pada instance Worker yang sama, dapat hilang/restart, bukan jumlah kuota atau circuit breaker global. Permintaan bersamaan dapat tetap mencapai penyedia. Jangan terus mengetes saat kuota habis; gunakan input manual atau tunggu reset sesuai dashboard provider.
- FREE_TIER_UNCONFIRMED: periksa proyek Gemini, atur flag hanya jika benar; OpenRouter bisa dipakai tanpa Gemini.
- PROVIDER_DISABLED / NOT_CONFIGURED: cek pengaturan atau secret terkait.
- PROVIDER_AUTH: cek key/akses proyek; jangan kirim key ke chat. Gemini Free Tier mungkin ditolak pada proyek tertentu.
- ORIGIN_DENIED: cek origin staging persis tanpa path/slash akhir; jangan menggunakan wildcard.
- ACCESS_DENIED: samakan token Worker dengan token sesi. Jangan menghapus proteksi untuk mengatasi error.
- VERSION_MISMATCH / respons gateway tidak valid: periksa kode Worker dan footer RC7; upgrade pasangan aplikasi/gateway. Jika Worker lama menolak permintaan, pesan dapat berupa BAD_REQUEST/HTTP 400.
- INVALID_AI_OUTPUT / AI_INCOMPLETE_OR_REFUSED: jangan mengisi angka sendiri. Perbaiki kualitas foto atau baca label manual; tidak ada fallback otomatis untuk penolakan/format invalid.
- Status OpenRouter model `openrouter/free` berarti router yang diminta; model aktual hanya bila provider mengirim metadata yang valid. Tidak ada jaminan dua model berbeda secara independen.

## 7. Checklist pilot dan rollback
Uji di staging: versi RC7; dua status dan tes teks; satu label jelas dan satu tidak terbaca; dua mode manual dan Hemat; batal sebelum kirim, foto/mode berubah, key salah, kuota habis; draf tidak otomatis masuk catatan; mode 3/4/6 semua angka null; OCR/input manual, database, menu 6/12 dan fitur resep RC5, backup/restore, dark/light, offline dan PWA. Lakukan validasi label ahli gizi dan periksa ketentuan penyedia sebelum memperluas penggunaan. Jangan mengirim data medis ke layanan gratis. Jika perlu rollback: tutup tab, pulihkan RC6 FULL dan kode Worker RC6 secara berpasangan, pulihkan konfigurasi yang sesuai dan cache versi RC6 dengan aman; simpan backup data. Nonaktifkan Worker/rotasi secret jika ada insiden. Tidak ada perubahan data pengguna di RC7.

Referensi resmi: https://ai.google.dev/gemini-api/docs/pricing ; https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite ; https://ai.google.dev/gemini-api/docs/api-key ; https://openrouter.ai/openrouter/free ; https://developers.cloudflare.com/workers/configuration/secrets/ ; https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/ . Ketersediaan akun dan live API belum diuji.
