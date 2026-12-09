/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import pagesSeo from "./client/seo/pages.seo.json";

const pagePaths = new Set(pagesSeo.pages.map(({ path }) => path));

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "serve-prerendered-preview",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const { pathname, search } = new URL(req.url ?? "/", "http://localhost");
          const canonicalPath = pathname.replace(/\/$/, "") || "/";
          if (pathname !== canonicalPath && pagePaths.has(canonicalPath)) {
            res.writeHead(308, { Location: canonicalPath + search }).end();
            return;
          }
          if (pathname !== "/" && pagePaths.has(pathname)) {
            req.url = `/_pages${pathname}.html${search}`;
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  css: {
    postcss: {
      plugins: [],
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  test: {
    root: path.resolve(import.meta.dirname, "client"),
    environment: "jsdom",
    globals: true,
    setupFiles: path.resolve(import.meta.dirname, "client", "src", "test", "setup.ts"),
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
}));
