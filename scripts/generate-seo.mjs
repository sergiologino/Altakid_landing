import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

function normalizeSiteUrl(raw) {
  if (!raw) return null;
  const trimmed = String(raw).trim().replace(/\/+$/, "");
  try {
    const u = new URL(trimmed);
    return u.origin;
  } catch {
    return null;
  }
}

function readDotEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf-8");
  const out = {};
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!key) continue;
    out[key] = value;
  }
  return out;
}

const clientEnvPath = path.resolve(repoRoot, "client", ".env");
const clientEnv = readDotEnvFile(clientEnvPath);

const siteUrl =
  normalizeSiteUrl(process.env.VITE_SITE_URL)
  || normalizeSiteUrl(process.env.SITE_URL)
  || normalizeSiteUrl(clientEnv.VITE_SITE_URL);

if (!siteUrl) {
  console.warn(
    "[generate-seo] VITE_SITE_URL is not set or invalid. Set VITE_SITE_URL=https://your-domain.ru or put it into client/.env.",
  );
}

const baseUrl = siteUrl ?? "https://example.com";
const today = new Date().toISOString().slice(0, 10);

const pagesPath = path.resolve(repoRoot, "client", "seo", "pages.seo.json");
const { pages } = JSON.parse(fs.readFileSync(pagesPath, "utf-8"));

const publicDir = path.resolve(repoRoot, "client", "public");
fs.mkdirSync(publicDir, { recursive: true });

const urlLines = pages
  .map((p) => {
    const loc = p.path === "/" ? `${baseUrl}/` : `${baseUrl}${p.path}`;
    const priority = p.path === "/" ? "1.0" : "0.8";
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n");

const robotsTxt = `User-agent: *
Allow: /

# Sitemap (все публичные URL лендинга — из client/seo/pages.seo.json)
Sitemap: ${baseUrl}/sitemap.xml
`;

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlLines}
</urlset>
`;

fs.writeFileSync(path.resolve(publicDir, "robots.txt"), robotsTxt, "utf-8");
fs.writeFileSync(path.resolve(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

console.log("[generate-seo] Wrote robots.txt and sitemap.xml with", pages.length, "URLs →", baseUrl);
