// DataNusa — server pratinjau lokal (hanya untuk pengembangan).
// Jalankan: node serve.ts  (lalu buka http://127.0.0.1:8124/)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "app");
const PORT = 8124;
const TIPE = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const jalur = normalize(join(root, url.pathname === "/" ? "index.html" : url.pathname));
    if (!jalur.startsWith(root)) { res.writeHead(403); res.end(); return; }
    const isi = await readFile(jalur);
    res.writeHead(200, { "content-type": TIPE[extname(jalur)] || "application/octet-stream" });
    res.end(isi);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("tidak ditemukan");
  }
}).listen(PORT, "127.0.0.1", () => {
  console.log("DataNusa berjalan di http://127.0.0.1:" + PORT + "/");
});
