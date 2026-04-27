# CHANGELOG (AI / память проекта)

- **2026-04-27** — Скриншоты приложения: конвертация в WebP, раскладка по секциям (не Hero), лайтбокс `ImageLightbox`, `appScreens.ts` / `convert-app-screens.mjs`.
- **2026-04-27** — Фон сайта: тайлинг `pattern-children-doodle.webp` (скрипт `scripts/convert-doodle-to-webp.mjs`), бледность через CSS `opacity` + `mix-blend-mode: multiply` на `body::before`.
- **2026-04-27** — Контент: только RuStore, пошаговка (родитель → ребёнок → QR → N детей/один тариф → правила), пробный период `TRIAL_DAYS` (14), убраны ссылки на Google Play; папка для будущих скриншотов `public/images/landing/`.
- **2026-04-27** — Исправлен белый экран: `ScrollRestoration` заменён на `ScrollToTop` — data router не используется (`BrowserRouter`).
- **2026-04-27** — Многостраничный лендинг (React Router), блок под Hero про веб для iPhone (web.altakid.ru), SEO/GEO: `pages.seo.json`, Helmet, JSON-LD, sitemap/robots из JSON, витесты, визуал + Unsplash WebP, ссылки RuStore/Play/веб в `links.ts`. Обновлены `docs/ai/*` (текущее состояние, архитектура, решения).
- **2026-04-27** — Инициализирована память в `docs/ai/`: обзор, архитектура, текущее состояние, решения, конвенции. Содержимое согласовано с `package.json`, Vite, Docker, `scripts/generate-seo.mjs` и исходниками клиента.
