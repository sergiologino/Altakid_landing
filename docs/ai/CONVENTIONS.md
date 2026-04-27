# Соглашения (по коду в репозитории)

## Импорты

- Алиас `@/` указывает на `client/src/` (и в `tsconfig.json` `paths`, и в `vite.config.ts` `resolve.alias`).
- Статичные картинки и ассеты из корня: `@assets/...` → `attached_assets/` (алиас сохранён; в контенте преимущественно внешние WebP URL из `lib/photoUrls.ts`).

## Маршруты и SEO

- Страницы в `client/src/pages/`, маршруты в `App.tsx`, мета-данные в `client/seo/pages.seo.json` (импорт в `loadPagesSeo.ts` для Helmet; тот же JSON читает `generate-seo.mjs` для sitemap).

## Стили и UI

- `components.json` — конфиг shadcn-подобного набора, стиль **new-york**, `cssVariables: true`, база **neutral**, иконки **lucide**.
- Глобальные стили: `client/src/index.css` (Tailwind 4 / Vite plugin).

## TypeScript

- `strict: true`, `noEmit: true` (только проверка, не emit отдельно от Vite).

## Env

- Публичные переменные Vite: префикс `VITE_` (см. `client/.env.example` и комментарии в `Dockerfile`).
