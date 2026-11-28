// DataNusa — data statistik Indonesia.
// Semua angka terverifikasi dari Badan Pusat Statistik (BPS), Bank Indonesia,
// Bank Dunia, dan APJII. Setiap angka dicantumkan sumber dan tahunnya.
// TIDAK ADA angka yang dikarang: yang tidak terverifikasi tidak masuk ke sini.
const DATANUSA = {
  meta: {
    nama: "DataNusa",
    judul: "DataNusa — Statistik Indonesia",
    tagline: "Angka resmi Indonesia, satu tempat.",
    diperbarui: "28 November 2026",
  },

  // Indikator utama di Beranda
  indikator: [
    { label: "Penduduk", nilai: "284,67 jt", ket: "jiwa, SUPAS 2025", sumber: "BPS, SUPAS 2025" },
    { label: "PDB", nilai: "Rp22.139 T", ket: "harga berlaku, 2024", sumber: "BPS, 2025" },
    { label: "Pertumbuhan Ekonomi", nilai: "5,03%", ket: "2024 (yoy)", sumber: "BPS, 2025" },
    { label: "Inflasi", nilai: "1,57%", ket: "Desember 2024 (yoy)", sumber: "BPS / Bank Indonesia" },
    { label: "Pengangguran (TPT)", nilai: "4,91%", ket: "Agustus 2024", sumber: "BPS, Sakernas" },
    { label: "Kemiskinan", nilai: "8,57%", ket: "September 2024", sumber: "BPS, Susenas" },
    { label: "IPM", nilai: "75,02", ket: "2024", sumber: "BPS, 2024" },
    { label: "Umur Harapan Hidup", nilai: "74,15 thn", ket: "2024", sumber: "BPS, 2024" },
  ],

  // Inflasi tahunan (Desember yoy, %)
  inflasi: {
    judul: "Inflasi Tahunan (Desember, yoy)",
    satuan: "%",
    sumber: "BPS / Bank Indonesia — Target inflasi 2,5±1%",
    tahun: [2020, 2021, 2022, 2023, 2024, 2025],
    nilai: [1.68, 1.87, 5.51, 2.61, 1.57, 2.92],
  },

  // Pertumbuhan PDB (%, yoy)
  pdbTumbuh: {
    judul: "Pertumbuhan PDB (% yoy)",
    satuan: "%",
    sumber: "BPS",
    tahun: [2022, 2023, 2024, 2025],
    nilai: [5.31, 5.05, 5.03, 5.11],
  },

  // Struktur umur 2025 (SUPAS 2025 + Bank Dunia 2025)
  umur: {
    judul: "Struktur Umur Penduduk 2025",
    satuan: "% dari penduduk",
    sumber: "BPS SUPAS 2025 (usia produktif 69,30%, lansia 60+ 11,97%) dan Bank Dunia 2025 (65+ 7,5%); kelompok 0–14 dihitung: 100 − 69,3 − 7,5",
    kelompok: [
      { label: "0–14 tahun", nilai: 23.2 },
      { label: "15–64 tahun (produktif)", nilai: 69.3 },
      { label: "65+ tahun", nilai: 7.5 },
    ],
  },

  // 10 provinsi penduduk terbanyak, pertengahan 2024 (BPS).
  // Total nasional pertengahan 2024: 281,6 juta jiwa.
  provinsi: {
    judul: "Provinsi: Penduduk, IPM, dan Kemiskinan",
    totalNasional: "281,6 juta jiwa (pertengahan 2024, BPS)",
    sumberPopulasi: "BPS, pertengahan 2024",
    sumberIpm: "BPS, IPM 2024",
    sumberMiskin: "BPS, Susenas September 2024",
    daftar: [
      { nama: "Jawa Barat", populasi: 50.35, ipm: 74.43, miskin: 7.08 },
      { nama: "Jawa Timur", populasi: 41.81, ipm: 74.09, miskin: 9.56 },
      { nama: "Jawa Tengah", populasi: 37.89, ipm: 73.88, miskin: 9.58 },
      { nama: "Sumatera Utara", populasi: 15.59, ipm: 74.02, miskin: 7.19 },
      { nama: "Banten", populasi: 12.43, ipm: 74.48, miskin: 5.70 },
      { nama: "DKI Jakarta", populasi: 10.68, ipm: 83.08, miskin: 4.14 },
      { nama: "Sulawesi Selatan", populasi: 9.46, ipm: 74.05, miskin: 7.77 },
      { nama: "Lampung", populasi: 9.42, ipm: 71.81, miskin: 10.62 },
      { nama: "Sumatera Selatan", populasi: 8.84, ipm: 72.30, miskin: 10.51 },
      { nama: "Riau", populasi: 6.73, ipm: 74.79, miskin: 6.36 },
    ],
  },

  // Ekonomi
  ekonomi: {
    pdb2024: { nilai: "Rp22.139,0 triliun", ket: "atas dasar harga berlaku", sumber: "BPS, 2025" },
    pdbPerKapita2024: { nilai: "Rp78,62 juta", ket: "US$4.960,33 per kapita, 2024", sumber: "BPS, 2025" },
    pdb2025: { nilai: "Rp23.821,1 triliun", ket: "harga berlaku, 2025", sumber: "BPS, 2026" },
    pdbPerKapita2025: { nilai: "Rp83,7 juta", ket: "US$5.083,4 per kapita, 2025", sumber: "BPS, 2026" },
    sektorPdb: {
      judul: "Kontribusi 5 Lapangan Usaha Terbesar terhadap PDB",
      satuan: "% dari PDB",
      sumber: "BPS, Triwulan III 2026 — kelima sektor = 65,31% PDB",
      data: [
        { label: "Industri pengolahan", nilai: 19.22 },
        { label: "Pertanian", nilai: 13.46 },
        { label: "Perdagangan", nilai: 13.24 },
        { label: "Konstruksi", nilai: 10.20 },
        { label: "Pertambangan", nilai: 9.19 },
      ],
    },
  },

  // Ketenagakerjaan (Sakernas Agustus 2024, BPS)
  kerja: {
    angkatanKerja: { nilai: "152,11 jt", ket: "orang, Agustus 2024", sumber: "BPS, Sakernas" },
    bekerja: { nilai: "144,64 jt", ket: "orang bekerja, Agustus 2024", sumber: "BPS, Sakernas" },
    menganggur: { nilai: "7,47 jt", ket: "orang, Agustus 2024", sumber: "BPS, Sakernas" },
    tpt: { nilai: "4,91%", ket: "TPT Agustus 2024", sumber: "BPS, Sakernas" },
    tpak: { nilai: "70,63%", ket: "TPAK Agustus 2024", sumber: "BPS, Sakernas" },
    formal: { nilai: "42,05%", ket: "pekerja formal, Agustus 2024", sumber: "BPS, Sakernas" },
    informal: { nilai: "57,95%", ket: "pekerja informal, Agustus 2024", sumber: "BPS, Sakernas" },
    upah: { nilai: "Rp3,27 jt", ket: "rata-rata upah buruh/bulan, Agustus 2024", sumber: "BPS, Sakernas" },
    tptTren: {
      judul: "Tingkat Pengangguran Terbuka (rata-rata tahunan)",
      satuan: "%",
      sumber: "BPS / Macrobond",
      tahun: [2021, 2022, 2023, 2024, 2025],
      nilai: [6.4, 5.8, 5.4, 4.9, 4.8],
    },
    sektorKerja: {
      judul: "Penduduk Bekerja menurut Lapangan Usaha (Agustus 2024)",
      satuan: "% dari penduduk bekerja",
      sumber: "BPS, Sakernas Agustus 2024",
      data: [
        { label: "Pertanian, kehutanan, perikanan", nilai: 28.18 },
        { label: "Perdagangan besar dan eceran", nilai: 18.89 },
        { label: "Industri pengolahan", nilai: 13.83 },
        { label: "Lapangan usaha lainnya", nilai: 39.10 },
      ],
    },
    statusKerja: {
      judul: "Penduduk Bekerja menurut Status Pekerjaan (Agustus 2024)",
      satuan: "% dari penduduk bekerja",
      sumber: "BPS, Sakernas Agustus 2024",
      data: [
        { label: "Berusaha", nilai: 38.85 },
        { label: "Buruh / karyawan / pegawai", nilai: 38.80 },
        { label: "Pekerja keluarga", nilai: 13.34 },
        { label: "Pekerja bebas", nilai: 9.01 },
      ],
    },
  },

  // Kemiskinan & kesejahteraan
  miskin: {
    tingkat: { nilai: "8,57%", ket: "September 2024 — terendah sejak 1960", sumber: "BPS, Susenas" },
    jumlah: { nilai: "24,06 jt", ket: "orang miskin, September 2024", sumber: "BPS, Susenas" },
    kota: { nilai: "6,66%", ket: "kemiskinan perkotaan, September 2024", sumber: "BPS, Susenas" },
    desa: { nilai: "11,34%", ket: "kemiskinan perdesaan, September 2024", sumber: "BPS, Susenas" },
    garis: { nilai: "Rp595.242", ket: "garis kemiskinan/kapita/bulan, September 2024", sumber: "BPS, Susenas" },
    ekstrem: { nilai: "1,13%", ket: "kemiskinan ekstrem, 3,17 jt orang, September 2024", sumber: "BPS, Susenas" },
    tren: {
      judul: "Tingkat Kemiskinan Nasional",
      satuan: "% penduduk",
      sumber: "BPS, Susenas",
      tahun: ["2019", "2021", "Sep 2023", "Mar 2024", "Sep 2024", "Mar 2025"],
      nilai: [9.41, 10.14, 9.36, 9.03, 8.57, 8.47],
    },
    ipm: {
      judul: "Indeks Pembangunan Manusia (IPM)",
      satuan: "skor 0–100",
      sumber: "BPS",
      tahun: [2023, 2024, 2025, 2026],
      nilai: [74.39, 75.02, 75.90, 76.59],
    },
    uhh: { nilai: "74,15 thn", ket: "umur harapan hidup, 2024 (2023: 73,93; 2025: 74,47)", sumber: "BPS" },
    melek: { nilai: "96,67%", ket: "angka melek huruf 15+ tahun, 2024", sumber: "BPS, Susenas" },
    rls: { nilai: "9,22 thn", ket: "rata-rata lama sekolah 15+ tahun, 2024", sumber: "BPS" },
    internet: { nilai: "72,8%", ket: "penduduk pengguna internet, 2024", sumber: "Bank Dunia" },
  },

  // Catatan kaki sumber global
  sumberUtama: [
    "Badan Pusat Statistik (BPS) — bps.go.id",
    "Bank Indonesia — bi.go.id",
    "Bank Dunia (World Bank) — data.worldbank.org",
    "Survei Penduduk Antar Sensus (SUPAS) 2025, Sakernas, dan Susenas",
  ],
};
