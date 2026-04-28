# AltaKid — лендинг (статический)

Сборка: Vite + React, отдача: **Nginx** со `index.html` для SPA-маршрутов. Репозиторий — только фронт, без бэкенда.

## Деплой в Coolify

### 1. Ресурс

1. В Coolify: **New Resource** → **Dockerfile** (или проект с Dockerfile в корне репозитория).
2. Укажите Git-репозиторий и ветку (например `main`).
3. **Build Pack**: Dockerfile, путь к файлу: **`Dockerfile`** (корень репозитория).

### 2. Порт

- Контейнер слушает **порт 80** (см. `EXPOSE 80` в `Dockerfile`).
- В настройках сервиса Coolify укажите **внутренний порт 80** (Public Port настраивается прокси Coolify/Traefik отдельно).

### 3. Переменные на этапе сборки (обязательно для продакшена)

Сайт и SEO (sitemap, robots, canonical) прошиваются в клиент **на этапе `npm run build`**. Задайте в Coolify раздел **Build Arguments** / **Build-time Environment** (имена без префикса `ARG` в UI часто совпадают с именами ниже):

| Переменная | Назначение |
|------------|------------|
| **`VITE_SITE_URL`** | Публичный origin сайта, **без** завершающего слэша. Пример: `https://altakid.ru` |

Без валидного `VITE_SITE_URL` в `generate-seo` подставится заглушка (`https://example.com`), и sitemap/robots будут неверными.

Опционально (верификация поисковиков, если используете в коде):

| Переменная | Назначение |
|------------|------------|
| `VITE_GOOGLE_SITE_VERIFICATION` | Мета-тег Google Search Console |
| `VITE_YANDEX_VERIFICATION` | Мета-тег Яндекс.Вебмастер |

В `Dockerfile` они объявлены как `ARG` и пробрасываются в `ENV` перед `npm run build` — задайте их в Coolify как build-time переменные.

### 4. Домен и HTTPS

В Coolify привяжите домен к приложению: обычно SSL выдаётся автоматически (Let’s Encrypt). Прокси направляет HTTPS на ваш контейнер; сам Nginx отвечает по HTTP на :80 — это ожидаемо за reverse proxy.

### 5. Проверка образа локально

```bash
docker build -t altakid-landing:local \
  --build-arg VITE_SITE_URL=https://ваш-домен.ru \
  .

docker run --rm -p 8080:80 altakid-landing:local
```

Откройте http://localhost:8080 и проверьте маршруты (SPA), например `/funkcii`.

Healthcheck образа дергает `GET http://127.0.0.1/` (см. `Dockerfile`) — Coolify может использовать это для статуса «здоров».

### 6. Обновление

После push в ветку, из которой Coolify делает сборку, запустится новый деплой. При смене продакшен-домена обновите `VITE_SITE_URL` и пересоберите.

---

## Локальная разработка

```bash
npm ci
npm run dev
```

Сборка как в Docker:

```bash
export VITE_SITE_URL=https://example.com   # или Windows: set VITE_SITE_URL=...
npm run build
npm run preview
```

Дополнительные ассеты изображений: `npm run screens` (нужен `sharp`, см. `scripts/convert-app-screens.mjs`).

---

## Файлы деплоя

| Файл | Роль |
|------|------|
| `Dockerfile` | Этап `node`: установка зависимостей, `npm run build`; этап `nginx`: копирование `/app/dist` в `/usr/share/nginx/html`. |
| `nginx.conf` | SPA: `try_files $uri $uri/ /index.html`. |
| `.dockerignore` | Исключает `node_modules`, `dist` и др. из контекста сборки. |

Dockerfile проверен сборкой `docker build` (multi-stage, артефакт `dist`, Nginx).
