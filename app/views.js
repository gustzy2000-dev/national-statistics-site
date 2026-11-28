// DataNusa — tampilan 6 halaman. Semua angka diambil dari DATANUSA (data.js).
function kartu(ind) {
  return '<div class="kartu"><div class="kartu-label">' + ind.label + '</div>' +
    '<div class="kartu-nilai">' + ind.nilai + '</div>' +
    '<div class="kartu-ket">' + ind.ket + '</div>' +
    '<div class="sumber">Sumber: ' + ind.sumber + '</div></div>';
}

function sumberBaris(teks) {
  return '<p class="sumber">Sumber: ' + teks + '</p>';
}

function viewBeranda() {
  const k = DATANUSA.indikator.map(kartu).join("");
  return '<section class="hero"><h1>Statistik Indonesia, Satu Tempat</h1>' +
    '<p>Angka resmi dari Badan Pusat Statistik dan lembaga lain — penduduk, ekonomi, ' +
    'ketenagakerjaan, kemiskinan, dan perbandingan provinsi. Diperbarui ' + DATANUSA.meta.diperbarui + '.</p></section>' +
    '<h2>Indikator Utama</h2><div class="grid">' + k + '</div>' +
    '<div class="grid2"><section class="panel"><h3>' + DATANUSA.inflasi.judul + '</h3>' +
    '<canvas id="ch-inflasi"></canvas>' + sumberBaris(DATANUSA.inflasi.sumber) + '</section>' +
    '<section class="panel"><h3>' + DATANUSA.pdbTumbuh.judul + '</h3>' +
    '<canvas id="ch-pdb"></canvas>' + sumberBaris(DATANUSA.pdbTumbuh.sumber) + '</section></div>' +
    '<section class="panel"><h3>Tentang DataNusa</h3>' +
    '<p>DataNusa menyajikan angka resmi Indonesia dalam Bahasa Indonesia, dengan sumber dan ' +
    'tahun yang jelas pada setiap angka. Data berasal dari: ' + DATANUSA.sumberUtama.join("; ") + '.</p></section>';
}

function viewPenduduk() {
  const prov = DATANUSA.provinsi.daftar;
  const labels = prov.map(function (p) { return p.nama.replace("Jawa ", "J.").replace("Sumatera ", "Sum.").replace("Sulawesi ", "Sul."); });
  return '<h2>Penduduk</h2>' +
    '<div class="grid">' +
    kartu({ label: "Penduduk (SUPAS 2025)", nilai: "284,67 jt", ket: "jiwa, tumbuh 1,08% per tahun", sumber: "BPS, SUPAS 2025" }) +
    kartu({ label: "Penduduk (pertengahan 2024)", nilai: "281,6 jt", ket: "jiwa, dasar data provinsi di bawah", sumber: "BPS, 2024" }) +
    kartu({ label: "Tinggal di Pulau Jawa", nilai: "55,65%", ket: "dari seluruh penduduk", sumber: "BPS, SUPAS 2025" }) +
    kartu({ label: "Usia Produktif (15–64)", nilai: "69,30%", ket: "196 juta jiwa", sumber: "BPS, SUPAS 2025" }) +
    kartu({ label: "Rasio Ketergantungan", nilai: "45,05", ket: "per 100 penduduk produktif", sumber: "BPS, SUPAS 2025" }) +
    kartu({ label: "Lansia 60+", nilai: "11,97%", ket: "dari seluruh penduduk", sumber: "BPS, SUPAS 2025" }) +
    '</div>' +
    '<section class="panel"><h3>10 Provinsi Penduduk Terbanyak (juta jiwa, 2024)</h3>' +
    '<canvas id="ch-prov-pop"></canvas>' +
    sumberBaris(DATANUSA.provinsi.sumberPopulasi + " — total nasional pertengahan 2024: " + DATANUSA.provinsi.totalNasional) +
    '</section>' +
    '<section class="panel"><h3>' + DATANUSA.umur.judul + '</h3>' +
    '<canvas id="ch-umur"></canvas>' + sumberBaris(DATANUSA.umur.sumber) + '</section>';
}

function viewEkonomi() {
  const e = DATANUSA.ekonomi;
  return '<h2>Ekonomi</h2>' +
    '<div class="grid">' +
    kartu({ label: "PDB 2024", nilai: e.pdb2024.nilai, ket: e.pdb2024.ket, sumber: e.pdb2024.sumber }) +
    kartu({ label: "PDB per Kapita 2024", nilai: e.pdbPerKapita2024.nilai, ket: e.pdbPerKapita2024.ket, sumber: e.pdbPerKapita2024.sumber }) +
    kartu({ label: "PDB 2025", nilai: e.pdb2025.nilai, ket: e.pdb2025.ket, sumber: e.pdb2025.sumber }) +
    kartu({ label: "PDB per Kapita 2025", nilai: e.pdbPerKapita2025.nilai, ket: e.pdbPerKapita2025.ket, sumber: e.pdbPerKapita2025.sumber }) +
    kartu({ label: "Pertumbuhan 2024", nilai: "5,03%", ket: "2025: 5,11%", sumber: "BPS" }) +
    kartu({ label: "Inflasi Des 2024", nilai: "1,57%", ket: "target BI 2,5±1%; Des 2025: 2,92%", sumber: "BPS / Bank Indonesia" }) +
    '</div>' +
    '<div class="grid2"><section class="panel"><h3>' + DATANUSA.pdbTumbuh.judul + '</h3>' +
    '<canvas id="ch-pdb2"></canvas>' + sumberBaris(DATANUSA.pdbTumbuh.sumber) + '</section>' +
    '<section class="panel"><h3>' + DATANUSA.inflasi.judul + '</h3>' +
    '<canvas id="ch-inflasi2"></canvas>' + sumberBaris(DATANUSA.inflasi.sumber) + '</section></div>' +
    '<section class="panel"><h3>' + e.sektorPdb.judul + '</h3>' +
    '<canvas id="ch-sektor"></canvas>' + sumberBaris(e.sektorPdb.sumber) + '</section>';
}

function viewKerja() {
  const k = DATANUSA.kerja;
  return '<h2>Ketenagakerjaan</h2>' +
    '<div class="grid">' +
    kartu({ label: "Angkatan Kerja", nilai: k.angkatanKerja.nilai, ket: k.angkatanKerja.ket, sumber: k.angkatanKerja.sumber }) +
    kartu({ label: "Penduduk Bekerja", nilai: k.bekerja.nilai, ket: k.bekerja.ket, sumber: k.bekerja.sumber }) +
    kartu({ label: "Penganggur", nilai: k.menganggur.nilai, ket: k.menganggur.ket, sumber: k.menganggur.sumber }) +
    kartu({ label: "TPT", nilai: k.tpt.nilai, ket: k.tpt.ket, sumber: k.tpt.sumber }) +
    kartu({ label: "TPAK", nilai: k.tpak.nilai, ket: k.tpak.ket, sumber: k.tpak.sumber }) +
    kartu({ label: "Rata-rata Upah", nilai: k.upah.nilai, ket: k.upah.ket, sumber: k.upah.sumber }) +
    kartu({ label: "Pekerja Formal", nilai: k.formal.nilai, ket: k.formal.ket, sumber: k.formal.sumber }) +
    kartu({ label: "Pekerja Informal", nilai: k.informal.nilai, ket: k.informal.ket, sumber: k.informal.sumber }) +
    '</div>' +
    '<div class="grid2"><section class="panel"><h3>' + k.tptTren.judul + '</h3>' +
    '<canvas id="ch-tpt"></canvas>' + sumberBaris(k.tptTren.sumber + " — Feb 2025: 4,76%; Agu 2025: 4,85%; Nov 2025: 4,74% (BPS)") + '</section>' +
    '<section class="panel"><h3>' + k.sektorKerja.judul + '</h3>' +
    '<canvas id="ch-sektor-kerja"></canvas>' + sumberBaris(k.sektorKerja.sumber) + '</section></div>' +
    '<section class="panel"><h3>' + k.statusKerja.judul + '</h3>' +
    '<canvas id="ch-status-kerja"></canvas>' + sumberBaris(k.statusKerja.sumber) + '</section>';
}

function viewMiskin() {
  const m = DATANUSA.miskin;
  return '<h2>Kemiskinan &amp; Kesejahteraan</h2>' +
    '<div class="grid">' +
    kartu({ label: "Tingkat Kemiskinan", nilai: m.tingkat.nilai, ket: m.tingkat.ket, sumber: m.tingkat.sumber }) +
    kartu({ label: "Jumlah Penduduk Miskin", nilai: m.jumlah.nilai, ket: m.jumlah.ket, sumber: m.jumlah.sumber }) +
    kartu({ label: "Kemiskinan Perkotaan", nilai: m.kota.nilai, ket: m.kota.ket, sumber: m.kota.sumber }) +
    kartu({ label: "Kemiskinan Perdesaan", nilai: m.desa.nilai, ket: m.desa.ket, sumber: m.desa.sumber }) +
    kartu({ label: "Garis Kemiskinan", nilai: m.garis.nilai, ket: m.garis.ket, sumber: m.garis.sumber }) +
    kartu({ label: "Kemiskinan Ekstrem", nilai: m.ekstrem.nilai, ket: m.ekstrem.ket, sumber: m.ekstrem.sumber }) +
    kartu({ label: "IPM 2024", nilai: "75,02", ket: "2023: 74,39; 2025: 75,90", sumber: "BPS" }) +
    kartu({ label: "Umur Harapan Hidup", nilai: m.uhh.nilai, ket: m.uhh.ket, sumber: m.uhh.sumber }) +
    kartu({ label: "Melek Huruf 15+", nilai: m.melek.nilai, ket: m.melek.ket, sumber: m.melek.sumber }) +
    kartu({ label: "Rata-rata Lama Sekolah", nilai: m.rls.nilai, ket: m.rls.ket, sumber: m.rls.sumber }) +
    kartu({ label: "Pengguna Internet", nilai: m.internet.nilai, ket: m.internet.ket, sumber: m.internet.sumber }) +
    '</div>' +
    '<div class="grid2"><section class="panel"><h3>' + m.tren.judul + '</h3>' +
    '<canvas id="ch-miskin"></canvas>' + sumberBaris(m.tren.sumber + " — Maret 2025: 8,47%") + '</section>' +
    '<section class="panel"><h3>' + m.ipm.judul + '</h3>' +
    '<canvas id="ch-ipm"></canvas>' + sumberBaris(m.ipm.sumber + " — 2026: 76,59") + '</section></div>';
}

function viewProvinsi() {
  return '<h2>Provinsi</h2>' +
    '<p>Perbandingan 10 provinsi penduduk terbanyak. Klik judul kolom untuk mengurutkan; ' +
    'ketik di kotak cari untuk menyaring provinsi.</p>' +
    '<div class="toolbar"><input id="cari-prov" type="search" placeholder="Cari provinsi…" aria-label="Cari provinsi">' +
    '<span id="hitung-prov" class="hitung"></span></div>' +
    '<div class="tabel-wrap"><table id="tabel-prov"><thead><tr>' +
    '<th data-kunci="nama">Provinsi ▲▼</th>' +
    '<th data-kunci="populasi">Penduduk (juta, 2024) ▲▼</th>' +
    '<th data-kunci="ipm">IPM 2024 ▲▼</th>' +
    '<th data-kunci="miskin">Kemiskinan Sep 2024 (%) ▲▼</th>' +
    '</tr></thead><tbody id="badan-prov"></tbody></table></div>' +
    sumberBaris("Penduduk: " + DATANUSA.provinsi.sumberPopulasi + " (" + DATANUSA.provinsi.totalNasional + "); " +
    "IPM: " + DATANUSA.provinsi.sumberIpm + "; Kemiskinan: " + DATANUSA.provinsi.sumberMiskin + ".");
}
