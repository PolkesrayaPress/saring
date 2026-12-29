# SARING | Checkpoint publicux2

- Project ID: SARING
- Candidate: 1.0.0-rc13-design2.7-manualai1-bilingual1-publicux2
- Baseline perubahan: publicux1
- Baseline paket kumulatif: 1.0.0-rc13-design2.7-i18n4
- Status: CANDIDATE, staging only
- Scope: memulihkan hero, tujuh menu utama dan empat foto beranda masyarakat yang hilang pada publicux1.
- Dipertahankan: navigasi samping ringkas, urutan isian label sebelum AI opsional, ID/EN, seluruh mode tenaga kesehatan, data dan perhitungan.

## Kriteria dan bukti

| ID | Kriteria | Bukti | Status |
| --- | --- | --- | --- |
| UX2-01 | Beranda masyarakat tidak melewati template hero asli | Inspeksi source: cabang publicHome dihapus | STATIC |
| UX2-02 | Tujuh kartu menu utama dan empat foto beranda ada | Inspeksi source home, photoCards, photos | STATIC |
| UX2-03 | Tombol kembali ke menu masih diikat | Inspeksi handler showModules | STATIC |
| UX2-04 | Navigasi ringkas dan label sebelum AI tetap ada | Inspeksi source | STATIC |
| UX2-05 | Unit/static suite tidak menambah kegagalan | Node test 554/571 pass, 17 fail sama baseline | PASS |
| UX2-06 | Render visual dan alur klik di ponsel/desktop | Browser lokal tidak tersedia | NOT_RUN |

## Risiko dan rollback

Belum ada verifikasi tampilan langsung. Risiko tersisa pada render foto, perilaku navigasi dan cache service worker di staging. Terapkan hanya pada salinan basis yang hash-nya cocok. Rollback ke basis dan cache sebelumnya bila uji gagal. Tidak ada perubahan data pengguna atau deployment produksi.


## UX3 candidate, 29 Desember 2026
Basis inspeksi: arsip lengkap bilingual1 dan pembaruan kumulatif publicux2 sebagai overlay kerja. Basis i18n4 yang diminta paket belum diverifikasi; jangan terapkan perubahan ini pada versi situs yang belum dicocokkan. Perubahan hanya pada navigasi, copy, i18n, identitas cache. Tidak ada perubahan rumus, data, hak akses, URL atau palet. Uji browser dan perangkat masih NOT_RUN.
