# Архитектура (факт по репозиторию)

## Тип системы

Один **frontend** — статическая SPA без backend-части в этом репозитории. В `package.json` явно указано: `"static landing only (no backend, no replit)"`.

## Сборка и выдача

1. **Vite 7** + **React 19**, корень Vite: `client/`, итог сборки: `dist/` (см. `vite.config.ts`).
2. **Маршрутизация (SPA)**: `react-router-dom` — вложенный layout, контент в `client/src/pages/`, `nginx` отдаёт `index.html` для всех путей (см. `nginx.conf`).
3. Скрипт `scripts/generate-seo.mjs` — перед `vite build` (в цепочке `npm run build` также `vitest run`) формирует `client/public/robots.txt` и `client/public/sitemap.xml` из `client/seo/pages.seo.json` и базы `VITE_SITE_URL` / `client/.env`.
4. **Per-route SEO**: `react-helmet-async` в `SeoHelmet` + данные из `client/seo/pages.seo.json` (через `loadPagesSeo.ts`).
5. **Docker**: multi-stage — `npm run build` в Node, статика в **nginx:alpine**; плейсхолдеры в `index.html` — `%VITE_*%` (Vite).

## Статический контент и алиасы

- `client/public/` — публичные ассеты, manifest, yandex-верификация, и т.д.
- Алиас `@` → `client/src/`, алиас `@assets` → `attached_assets/` в корне репозитория (см. `vite.config.ts`).

## Аналитика (видно в разметке)

В `client/index.html` встроен счётчик **Yandex.Metrika** (идентификатор счётчика в скрипте на странице).
