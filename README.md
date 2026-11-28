# DataNusa — Statistik Indonesia

[![DataNusa](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gustzy2000-dev/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gustzy2000-dev/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**DataNusa** adalah situs statistik nasional Indonesia dalam Bahasa Indonesia:
angka resmi dari BPS dan lembaga lain, dengan sumber dan tahun yang jelas
pada setiap angka — bukan situs resmi BPS dan tidak memakai logo BPS.

## Isi situs

- **Beranda** — 8 indikator utama (penduduk, PDB, pertumbuhan, inflasi,
  pengangguran, kemiskinan, IPM, umur harapan hidup) plus grafik inflasi
  dan pertumbuhan PDB.
- **Penduduk** — 284,67 juta jiwa (SUPAS 2025), 281,6 juta jiwa
  (pertengahan 2024), 55,65% tinggal di Pulau Jawa, usia produktif 69,30%,
  grafik 10 provinsi penduduk terbanyak, dan struktur umur.
- **Ekonomi** — PDB 2024 Rp22.139 triliun (per kapita Rp78,62 juta),
  PDB 2025 Rp23.821,1 triliun (per kapita Rp83,7 juta), tren inflasi
  2020–2025, dan 5 lapangan usaha terbesar penyumbang PDB.
- **Ketenagakerjaan** — angkatan kerja 152,11 juta, TPT 4,91% (Agustus 2024),
  upah rata-rata Rp3,27 juta/bulan, formal 42,05% / informal 57,95%,
  tren pengangguran, dan lapangan usaha tempat orang bekerja.
- **Kemiskinan & Kesejahteraan** — kemiskinan 8,57% (September 2024),
  garis kemiskinan Rp595.242/kapita/bulan, IPM 75,02, umur harapan hidup
  74,15 tahun, melek huruf 96,67%, pengguna internet 72,8%.
- **Provinsi** — tabel perbandingan 10 provinsi penduduk terbanyak
  (penduduk, IPM, kemiskinan) dengan pengurutan dan kotak cari yang
  benar-benar berfungsi.

Semua grafik digambar sendiri di canvas — tanpa pustaka luar, tanpa
permintaan jaringan. Situs berjalan dari berkas statis dan responsif
(desktop dan telepon).

## Menjalankan

```sh
node serve.ts
# buka http://127.0.0.1:8124/
```

## Sumber data

Badan Pusat Statistik (BPS) — bps.go.id; Bank Indonesia; Bank Dunia;
SUPAS 2025; Sakernas Agustus 2024; Susenas September 2024.
Setiap angka di situs mencantumkan sumber dan tahunnya.

## Lisensi

MIT — lihat `LICENSE`.
