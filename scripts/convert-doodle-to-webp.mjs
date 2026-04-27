import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, "client", "public", "images", "landing");
const outFile = path.join(outDir, "pattern-children-doodle.webp");

const defaultSrc = path.join(
  "C:\\Users\\savki\\.cursor\\projects\\e-1-MyProjects-1-Human-robofriend-Application\\assets",
  "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_good-3b37f549-c1f4-481d-9dc3-a9ab1d7eddc6.png"
);

const src = process.env.DOODLE_PNG
  ? path.resolve(process.env.DOODLE_PNG)
  : defaultSrc;

if (!fs.existsSync(src)) {
  console.error("Source PNG not found:", src);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const meta = await sharp(src).metadata();
await sharp(src)
  .modulate({ saturation: 0.4, brightness: 1.06 })
  .webp({ quality: 80, effort: 6, alphaQuality: 100 })
  .toFile(outFile);

console.log("[convert-doodle] Wrote", outFile, "from", src, "→", (await fs.promises.stat(outFile)).size, "bytes", { width: meta.width, height: meta.height });
