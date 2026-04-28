import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const sourcesDir = path.join(repoRoot, "attached_assets/app-screen-sources");
const outDir = path.join(repoRoot, "client/public/images/landing");

const lanczos = { kernel: sharp.kernel.lanczos3 };
const defaultWebp = { quality: 96, effort: 6 };
const statisticsWebp = { quality: 98, effort: 6 };

/**
 * Целевая высота 1-й иллюстрации ≈ масштабу геолокации (~896px при ширине ~427 → при ширине 520 высота ~1008).
 */
const STATS_MAX_HEIGHT = 1008;
const STATS_TARGET_WIDTH = 520;

const jobs = [
  {
    out: "screen-parent-statistics.webp",
    in: "screen-parent-statistics.png",
    trim: 12,
    resizeWidth: STATS_TARGET_WIDTH,
    maxHeight: STATS_MAX_HEIGHT,
    webpOpts: statisticsWebp,
  },
  {
    out: "screen-parent-location.webp",
    in: "screen-parent-location.png",
    trim: 30,
  },
  {
    out: "screen-parent-restrictions.webp",
    in: "screen-parent-restrictions.png",
    trim: false,
  },
  {
    out: "screen-child-locked.webp",
    in: "screen-child-locked.png",
    trim: false,
    cropBorder: 6,
  },
  {
    out: "screen-parent-unlock-modal.webp",
    in: "screen-parent-unlock-modal.png",
    trim: false,
  },
  {
    out: "screen-vision-promo.webp",
    in: "screen-vision-promo.png",
    trim: 30,
  },
  {
    out: "screen-vision-hub.webp",
    in: "screen-vision-hub.png",
    trim: false,
    cropBorder: 6,
  },
];

fs.mkdirSync(outDir, { recursive: true });

for (const job of jobs) {
  const inputPath = path.join(sourcesDir, job.in);
  if (!fs.existsSync(inputPath)) {
    console.error("Missing source:", inputPath);
    process.exit(1);
  }

  let pipeline = sharp(inputPath);
  if (job.trim !== false) {
    const buf = await sharp(inputPath).trim({ threshold: job.trim }).toBuffer();
    pipeline = sharp(buf);
  }

  let meta = await pipeline.metadata();

  if (
    job.cropBorder &&
    meta.width &&
    meta.height &&
    meta.width > 2 * job.cropBorder &&
    meta.height > 2 * job.cropBorder
  ) {
    const b = job.cropBorder;
    pipeline = pipeline.extract({
      left: b,
      top: b,
      width: meta.width - 2 * b,
      height: meta.height - 2 * b,
    });
    meta = await pipeline.metadata();
  }

  if (job.resizeWidth && meta.width) {
    const resizedBuf = await pipeline
      .resize({
        width: job.resizeWidth,
        ...lanczos,
        withoutEnlargement: false,
      })
      .toBuffer();
    pipeline = sharp(resizedBuf);
    meta = await pipeline.metadata();
  }

  if (job.maxHeight && meta.height && meta.width) {
    const h = Math.min(job.maxHeight, meta.height);
    if (h < meta.height) {
      const croppedBuf = await pipeline
        .extract({
          left: 0,
          top: 0,
          width: meta.width,
          height: h,
        })
        .toBuffer();
      pipeline = sharp(croppedBuf);
      meta = await pipeline.metadata();
    }
  }

  if (job.upscaleMinWidth && meta.width && meta.width < job.upscaleMinWidth) {
    pipeline = pipeline.resize({
      width: job.upscaleMinWidth,
      ...lanczos,
      withoutEnlargement: false,
    });
    meta = await pipeline.metadata();
  }

  const maxW = 1200;
  if (meta.width && meta.width > maxW) {
    pipeline = pipeline.resize({
      width: maxW,
      withoutEnlargement: true,
      ...lanczos,
    });
    meta = await pipeline.metadata();
  }

  const outPath = path.join(outDir, job.out);
  const webpSettings = job.webpOpts ? { ...defaultWebp, ...job.webpOpts } : defaultWebp;
  await pipeline.webp(webpSettings).toFile(outPath);
  const st = await fs.promises.stat(outPath);
  console.log(job.out, "←", job.in, (st.size / 1024).toFixed(1) + " KB");
}
