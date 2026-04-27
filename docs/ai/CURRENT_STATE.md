# Текущее состояние

## Стек

- **React 19**, **TypeScript** (strict), **Vite 7**, **Tailwind CSS 4** (`@tailwindcss/vite`), **Radix UI** + shadcn-подобные UI (`client/src/components/ui`).
- **react-router-dom** — многостраничный SPA (`BrowserRouter`); маршруты: главная, `/dlya-iphone`, `/funkcii`, `/funkcii/:slug`, `/kak-eto-rabotaet`, 404. Скролл при переходе: компонент `ScrollToTop` (не `ScrollRestoration` — тот требует data router).
- **react-helmet-async** — per-route `title`, `description`, `keywords`, `canonical`, Open Graph, Twitter; базовые теги в `client/index.html`.
- **Framer Motion** — анимации на лендинге.
- **JSON-LD** — на главной: Organization, WebSite, SoftwareApplication, FAQPage; на статьях — по типу страницы (Article, WebPage, Collection, HowTo).

## SEO

- Список URL и мета: **`client/seo/pages.seo.json`** (single source of truth для генерации sitemap).
- `scripts/generate-seo.mjs` — `robots.txt` и `sitemap.xml` в `client/public` перед сборкой; URL → из `pages.seo.json`, база — `VITE_SITE_URL` / `client/.env`.
- **Пример** `.env.example`: `VITE_SITE_URL=https://altakid.ru`.
- **Изображения Hero**: `client/src/lib/photoUrls.ts` — только внешние Unsplash для Hero (по запросу не менялись).
- **Скриншоты интерфейса**: `client/public/images/landing/screen-*.webp`, реестр `client/src/lib/appScreens.ts`, конвертация `node scripts/convert-app-screens.mjs`. Увеличение по клику: `ImageLightbox` (модальное окно, пропорции, max по высоте вьюпорта).
- **Фон страницы**: тайл `client/public/images/landing/pattern-children-doodle.webp`, стили в `client/src/index.css` (`body::before`: `opacity`, `mix-blend-mode: multiply`). Пересборка из PNG: `node scripts/convert-doodle-to-webp.mjs` (опционально `DOODLE_PNG=путь`).

## Скрипты npm

| Скрипт   | Назначение |
|----------|------------|
| `dev`    | Vite, порт **5000** |
| `build`  | `generate-seo` → `vitest run` → `vite build` |
| `test`   | `vitest run` |
| `check`  | `tsc` |
| `preview`| Превью, порт **5000** |

## Тесты

- **Vitest** + **Testing Library** + `jsdom`; проверка `client/seo/pages.seo.json` (`client/src/seo/pagesSeo.test.ts`).

## Ссылки (код)

- `client/src/lib/links.ts`: **RuStore** (единственный магазин в текстах), `TRIAL_DAYS` (14), **web.altakid.ru** (`WEB_PARENT_APP_URL`). Скриншоты: каталог-заглушка `client/public/images/landing/`, комментарий в `photoUrls.ts`.

## Сборка Docker

- Без изменений: build-args `VITE_*` для каноникала и SEO при `npm run build`.
