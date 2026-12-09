import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import { build, loadEnv } from "vite";

const repo = path.resolve(import.meta.dirname, "..");
const client = path.join(repo, "client");
const dist = path.join(repo, "dist");
const site = new URL(process.env.VITE_SITE_URL || "https://altakid.ru");
if (site.protocol !== "https:" || site.href !== `${site.origin}/`) {
  throw new Error("VITE_SITE_URL must be an HTTPS origin without a path, query or credentials.");
}
process.env.VITE_SITE_URL = site.origin;

const { pages } = JSON.parse(await readFile(path.join(client, "seo/pages.seo.json"), "utf8"));
const env = loadEnv("production", client);
const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const verification = [
  ["google-site-verification", env.VITE_GOOGLE_SITE_VERIFICATION],
  ["yandex-verification", env.VITE_YANDEX_VERIFICATION],
].filter(([, value]) => value?.trim()).map(
  ([name, value]) => `<meta name="${name}" content="${escapeHtml(value.trim())}">`,
).join("");

const configFile = path.join(repo, "vite.config.ts");
await build({ configFile });
const template = await readFile(path.join(dist, "index.html"), "utf8");
const headMarker = "<!--app-head-->";
const rootMarker = '<div id="root"></div>';
assert.ok(template.includes(headMarker) && template.includes(rootMarker), "Missing prerender markers");

const serverDir = await mkdtemp(path.join(repo, ".prerender-"));
try {
  await build({
    configFile,
    build: {
      ssr: path.join(client, "src/prerender.tsx"),
      outDir: serverDir,
      rollupOptions: { output: { entryFileNames: "prerender.mjs" } },
    },
  });
  const { renderPage } = await import(pathToFileURL(path.join(serverDir, "prerender.mjs")).href);
  for (const route of [...pages, { path: "/404", h1: "404" }]) {
    const rendered = renderPage(route.path);
    const splitAt = rendered.indexOf('<div id="root">');
    assert.ok(splitAt >= 0, `Missing root for ${route.path}`);
    const html = template.replace(headMarker, () => verification + rendered.slice(0, splitAt))
      .replace(rootMarker, () => rendered.slice(splitAt));
    const dom = new JSDOM(html);
    const { document } = dom.window;
    const canonical = [...document.querySelectorAll('link[rel="canonical"]')];
    assert.equal(document.querySelector("main h1")?.textContent?.trim(), route.h1, route.path);
    assert.equal(document.head.querySelectorAll("title").length, 1, route.path);
    if (route.path === "/404") {
      assert.equal(canonical.length, 0);
      assert.equal(document.querySelector('meta[name="robots"]')?.content, "noindex,follow");
    } else {
      assert.equal(canonical.length, 1, route.path);
      assert.equal(canonical[0].href, new URL(route.path, site).href);
      assert.equal(document.head.querySelectorAll('meta[name="description"]').length, 1, route.path);
      assert.ok(document.querySelector('main a[href], nav a[href]'), route.path);
    }
    dom.window.close();
    const file = route.path === "/" ? "index.html" : route.path === "/404" ? "404.html" : `_pages${route.path}.html`;
    const destination = path.join(dist, file);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html);
  }
} finally {
  assert.equal(path.dirname(path.resolve(serverDir)), repo);
  await rm(serverDir, { recursive: true, force: true });
}

const urls = pages.map(({ path }) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`);
console.log(`[build-landing] Generated and checked ${pages.length} pages and 404 for ${site.origin}`);
