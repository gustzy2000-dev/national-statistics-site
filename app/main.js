// DataNusa — perute halaman + pengikat grafik dan tabel provinsi.
const HALAMAN = {
  beranda: { judul: "Beranda", view: viewBeranda },
  penduduk: { judul: "Penduduk", view: viewPenduduk },
  ekonomi: { judul: "Ekonomi", view: viewEkonomi },
  ketenagakerjaan: { judul: "Ketenagakerjaan", view: viewKerja },
  kemiskinan: { judul: "Kemiskinan & Kesejahteraan", view: viewMiskin },
  provinsi: { judul: "Provinsi", view: viewProvinsi },
};

let urutProv = { kunci: "populasi", naik: false };

function gambar(id, fn) {
  const el = document.getElementById(id);
  if (el) fn(el);
}

function gambarGrafik(hal) {
  const D = DATANUSA;
  if (hal === "beranda") {
    gambar("ch-inflasi", function (c) { drawLine(c, D.inflasi.tahun, D.inflasi.nilai, { satuan: "%" }); });
    gambar("ch-pdb", function (c) { drawLine(c, D.pdbTumbuh.tahun, D.pdbTumbuh.nilai, { satuan: "%" }); });
  } else if (hal === "penduduk") {
    const prov = D.provinsi.daftar;
    gambar("ch-prov-pop", function (c) {
      drawBar(c, prov.map(function (p) { return p.nama.replace("Jawa ", "J.").replace("Sumatera ", "Sum.").replace("Sulawesi ", "Sul."); }),
        prov.map(function (p) { return p.populasi; }), { satuan: "jt", desimal: 1 });
    });
    gambar("ch-umur", function (c) {
      drawHBar(c, D.umur.kelompok.map(function (g) { return g.label; }),
        D.umur.kelompok.map(function (g) { return g.nilai; }), { satuan: "%", desimal: 1 });
    });
  } else if (hal === "ekonomi") {
    gambar("ch-pdb2", function (c) { drawLine(c, D.pdbTumbuh.tahun, D.pdbTumbuh.nilai, { satuan: "%" }); });
    gambar("ch-inflasi2", function (c) { drawLine(c, D.inflasi.tahun, D.inflasi.nilai, { satuan: "%" }); });
    gambar("ch-sektor", function (c) {
      drawHBar(c, D.ekonomi.sektorPdb.data.map(function (s) { return s.label; }),
        D.ekonomi.sektorPdb.data.map(function (s) { return s.nilai; }), { satuan: "%" });
    });
  } else if (hal === "ketenagakerjaan") {
    gambar("ch-tpt", function (c) { drawLine(c, D.kerja.tptTren.tahun, D.kerja.tptTren.nilai, { satuan: "%", desimal: 1 }); });
    gambar("ch-sektor-kerja", function (c) {
      drawHBar(c, D.kerja.sektorKerja.data.map(function (s) { return s.label; }),
        D.kerja.sektorKerja.data.map(function (s) { return s.nilai; }), { satuan: "%" });
    });
    gambar("ch-status-kerja", function (c) {
      drawHBar(c, D.kerja.statusKerja.data.map(function (s) { return s.label; }),
        D.kerja.statusKerja.data.map(function (s) { return s.nilai; }), { satuan: "%" });
    });
  } else if (hal === "kemiskinan") {
    gambar("ch-miskin", function (c) { drawLine(c, D.miskin.tren.tahun, D.miskin.tren.nilai, { satuan: "%" }); });
    gambar("ch-ipm", function (c) { drawLine(c, D.miskin.ipm.tahun, D.miskin.ipm.nilai, { desimal: 2 }); });
  }
}

function isiTabelProvinsi() {
  const cari = (document.getElementById("cari-prov").value || "").toLowerCase();
  let daftar = DATANUSA.provinsi.daftar.slice();
  if (cari) daftar = daftar.filter(function (p) { return p.nama.toLowerCase().indexOf(cari) !== -1; });
  const k = urutProv.kunci;
  daftar.sort(function (a, b) {
    const x = a[k], y = b[k];
    const banding = typeof x === "string" ? x.localeCompare(y, "id") : x - y;
    return urutProv.naik ? banding : -banding;
  });
  const badan = document.getElementById("badan-prov");
  badan.innerHTML = daftar.map(function (p) {
    return "<tr><td>" + p.nama + "</td><td>" + fmtID(p.populasi) + "</td><td>" +
      fmtID(p.ipm) + "</td><td>" + fmtID(p.miskin) + "</td></tr>";
  }).join("") || '<tr><td colspan="4">Tidak ada provinsi yang cocok.</td></tr>';
  document.getElementById("hitung-prov").textContent =
    daftar.length + " dari " + DATANUSA.provinsi.daftar.length + " provinsi";
}

function ikatTabelProvinsi() {
  const cari = document.getElementById("cari-prov");
  cari.addEventListener("input", isiTabelProvinsi);
  document.querySelectorAll("#tabel-prov th").forEach(function (th) {
    th.addEventListener("click", function () {
      const kunci = th.getAttribute("data-kunci");
      if (urutProv.kunci === kunci) urutProv.naik = !urutProv.naik;
      else { urutProv.kunci = kunci; urutProv.naik = true; }
      isiTabelProvinsi();
    });
  });
  isiTabelProvinsi();
}

function halamanAktif() {
  const h = (location.hash || "#/beranda").replace(/^#\/?/, "");
  return HALAMAN[h] ? h : "beranda";
}

function render() {
  const hal = halamanAktif();
  document.querySelectorAll("nav a").forEach(function (a) {
    a.classList.toggle("aktif", a.getAttribute("href") === "#/" + hal);
  });
  document.getElementById("app").innerHTML = HALAMAN[hal].view();
  document.title = "DataNusa — " + HALAMAN[hal].judul;
  gambarGrafik(hal);
  if (hal === "provinsi") ikatTabelProvinsi();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
document.addEventListener("DOMContentLoaded", render);
