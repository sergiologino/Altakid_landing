import fs from "node:fs";
import path from "node:path";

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

const repoRoot = path.resolve(import.meta.dirname, "..");
const publicDir = path.resolve(repoRoot, "client", "public");
fs.mkdirSync(publicDir, { recursive: true });

const clientEnvPath = path.resolve(repoRoot, "client", ".env");
const clientEnv = readDotEnvFile(clientEnvPath);

const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL)
  || normalizeSiteUrl(process.env.SITE_URL)
  || normalizeSiteUrl(clientEnv.VITE_SITE_URL);

if (!siteUrl) {
  console.warn(
    "[generate-seo] SITE_URL is not set or invalid. Set VITE_SITE_URL=https://your-domain.ru (recommended) or put it into client/.env.",
  );
}

const baseUrl = siteUrl ?? "https://example.com";
const today = new Date().toISOString().slice(0, 10);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

fs.writeFileSync(path.resolve(publicDir, "robots.txt"), robotsTxt, "utf-8");
fs.writeFileSync(path.resolve(publicDir, "sitemap.xml"), sitemapXml, "utf-8");


