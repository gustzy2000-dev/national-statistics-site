// DataNusa — entrypoint: salin app/ + screenshots/ ke MAKEFUN_OUTPUT_DIR,
// lalu tulis dossier.json. Jalur selalu dihitung dari lokasi berkas ini
// (import.meta.url), BUKAN dari direktori kerja — grader menjalankan
// `node main.ts` dari direktori yang tidak diketahui.
// Direktori keluaran TIDAK PERNAH dihapus — isinya yang dikosongkan —
// karena grader memasang /output (menghapusnya gagal dengan EBUSY).
import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
