// DataNusa — pembantu grafik canvas (tanpa pustaka luar).
// Bar vertikal, bar horizontal, dan garis. Semua digambar sendiri di <canvas>.
function fmtID(n, desimal) {
  const d = desimal === undefined ? 2 : desimal;
  return Number(n).toFixed(d).replace(".", ",");
}

function setupCanvas(canvas, h) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

const WARNA = ["#0b3d91", "#1d6fb8", "#3a9ad9", "#7fb8e8", "#b7d8f2", "#e8a13c", "#d94f30", "#2e7d5b", "#6a4fa3", "#8c6d3f"];

function sumbuY(ctx, w, h, pad, min, max, satuan) {
  ctx.strokeStyle = "#cbd5e1";
  ctx.fillStyle = "#64748b";
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const y = h - pad.b - ((v - min) / (max - min)) * (h - pad.t - pad.b);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(fmtID(v, 1) + (satuan ? " " + satuan : ""), pad.l - 6, y + 4);
  }
}

// Grafik batang vertikal.
function drawBar(canvas, labels, values, opts) {
  const o = opts || {};
  const H = o.height || 260;
  const { ctx, w, h } = setupCanvas(canvas, H);
  const pad = { t: 26, r: 12, b: 34, l: 52 };
  const max = Math.max.apply(null, values) * 1.12;
  const min = 0;
  sumbuY(ctx, w, h, pad, min, max, o.satuan);
  const slot = (w - pad.l - pad.r) / labels.length;
  const barW = Math.min(46, slot * 0.62);
  ctx.textAlign = "center";
  labels.forEach(function (lab, i) {
    const x = pad.l + slot * i + slot / 2;
    const bh = ((values[i] - min) / (max - min)) * (h - pad.t - pad.b);
    const y = h - pad.b - bh;
    ctx.fillStyle = WARNA[i % WARNA.length];
    ctx.fillRect(x - barW / 2, y, barW, bh);
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(fmtID(values[i], o.desimal === undefined ? 2 : o.desimal), x, y - 6);
    ctx.fillStyle = "#475569";
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(String(lab), x, h - pad.b + 16);
  });
}

// Grafik batang horizontal.
function drawHBar(canvas, labels, values, opts) {
  const o = opts || {};
  const H = o.height || Math.max(200, labels.length * 44 + 30);
  const { ctx, w, h } = setupCanvas(canvas, H);
  const pad = { t: 12, r: 64, b: 12, l: 190 };
  const max = Math.max.apply(null, values) * 1.12;
  const slot = (h - pad.t - pad.b) / labels.length;
  const barH = Math.min(26, slot * 0.6);
  labels.forEach(function (lab, i) {
    const y = pad.t + slot * i + slot / 2;
    const bw = (values[i] / max) * (w - pad.l - pad.r);
    ctx.fillStyle = WARNA[i % WARNA.length];
    ctx.fillRect(pad.l, y - barH / 2, bw, barH);
    ctx.fillStyle = "#0f172a";
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(lab), pad.l - 8, y + 4);
    ctx.textAlign = "left";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(fmtID(values[i], o.desimal === undefined ? 2 : o.desimal) + (o.satuan ? " " + o.satuan : ""), pad.l + bw + 6, y + 4);
  });
}

// Grafik garis dengan titik.
function drawLine(canvas, labels, values, opts) {
  const o = opts || {};
  const H = o.height || 260;
  const { ctx, w, h } = setupCanvas(canvas, H);
  const pad = { t: 26, r: 16, b: 34, l: 52 };
  let min = Math.min.apply(null, values);
  let max = Math.max.apply(null, values);
  const span = max - min || 1;
  min = Math.max(0, min - span * 0.25);
  max = max + span * 0.25;
  sumbuY(ctx, w, h, pad, min, max, o.satuan);
  const xAt = function (i) {
    return pad.l + (i / (labels.length - 1)) * (w - pad.l - pad.r);
  };
  const yAt = function (v) {
    return h - pad.b - ((v - min) / (max - min)) * (h - pad.t - pad.b);
  };
  ctx.strokeStyle = "#0b3d91";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach(function (v, i) {
    if (i === 0) ctx.moveTo(xAt(i), yAt(v));
    else ctx.lineTo(xAt(i), yAt(v));
  });
  ctx.stroke();
  ctx.textAlign = "center";
  values.forEach(function (v, i) {
    ctx.fillStyle = "#0b3d91";
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(v), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(v), 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(fmtID(v, o.desimal === undefined ? 2 : o.desimal), xAt(i), yAt(v) - 10);
    ctx.fillStyle = "#475569";
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(String(labels[i]), xAt(i), h - pad.b + 16);
  });
}
