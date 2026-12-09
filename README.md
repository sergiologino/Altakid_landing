# AltaKid — лендинг (статический)

Vite и React генерируют готовый HTML для каждого публичного маршрута. Nginx отдаёт страницы и ресурсы из `dist`. Для интерактивных элементов React подключается в браузере.

## Деплой в Coolify

### 1. Ресурс

1. В Coolify: **New Resource** → **Dockerfile** (или проект с Dockerfile в корне репозитория).
2. Укажите Git-репозиторий и ветку (например `main`).
3. **Build Pack**: Dockerfile, путь к файлу: **`Dockerfile`** (корень репозитория).

### 2. Порт

- Контейнер слушает **порт 80** (см. `EXPOSE 80` в `Dockerfile`).
- В настройках сервиса Coolify укажите **внутренний порт 80** (Public Port настраивается прокси Coolify/Traefik отдельно).

### 3. Переменные на этапе сборки

Сайт и SEO (sitemap, robots, canonical) прошиваются в клиент **на этапе `npm run build`**. Задайте в Coolify раздел **Build Arguments** / **Build-time Environment** (имена без префикса `ARG` в UI часто совпадают с именами ниже):

| Переменная | Назначение |
|------------|------------|
| **`VITE_SITE_URL`** | Публичный origin сайта, **без** завершающего слэша. Пример: `https://altakid.ru` |

По умолчанию сборка использует `https://altakid.ru`. Передайте `VITE_SITE_URL`, если собираете сайт для другого HTTPS-домена. Сборка проверяет адрес и метаданные каждой страницы.

Опционально (верификация поисковиков, если используете в коде):

| Переменная | Назначение |
|------------|------------|
| `VITE_GOOGLE_SITE_VERIFICATION` | Мета-тег Google Search Console |
| `VITE_YANDEX_VERIFICATION` | Мета-тег Яндекс.Вебмастер |

В `Dockerfile` они объявлены как `ARG` и пробрасываются в `ENV` перед `npm run build`. Существующий файл подтверждения Яндекс Вебмастера доступен по прежнему адресу.

### 4. Домен и HTTPS

На внешнем прокси настройте постоянные перенаправления с HTTP и `www` на `https://altakid.ru` с сохранением пути и параметров. Контейнер принимает трафик от прокси по HTTP на порту 80.

### 5. Проверка образа локально

```bash
docker build -t altakid-landing:local \
  --build-arg VITE_SITE_URL=https://ваш-домен.ru \
  .

docker run --rm -p 8080:80 altakid-landing:local
```

Откройте `http://localhost:8080/funkcii/raspisanie-blokirovki`. В исходном HTML должны быть заголовок и текст инструкции с собственным canonical. Проверьте `/sitemap.xml` и ответ `404` на несуществующий путь.

Healthcheck образа дергает `GET http://127.0.0.1/` (см. `Dockerfile`) — Coolify может использовать это для статуса «здоров».

### 6. Обновление

В Coolify запустите деплой нужного коммита из ветки `main`. После публикации проверьте sitemap и выбранный canonical в Яндекс Вебмастере, затем отправьте изменившиеся страницы на переобход.

---

## Локальная разработка

```bash
npm ci
npm run dev
```

Сборка как в Docker:

```bash
npm run build
npm run preview
```

Дополнительные ассеты изображений: `npm run screens` (нужен `sharp`, см. `scripts/convert-app-screens.mjs`).

---

## Файлы деплоя

| Файл | Роль |
|------|------|
| `Dockerfile` | Этап `node`: установка зависимостей, `npm run build`; этап `nginx`: копирование `/app/dist` в `/usr/share/nginx/html`. |
| `nginx.conf` | Отдаёт готовые HTML-страницы, перенаправляет URL с конечным слэшем и возвращает HTTP 404 для отсутствующих путей. |
| `scripts/build-landing.mjs` | Собирает и проверяет HTML, `robots.txt` и `sitemap.xml` из списка страниц. |
| `.dockerignore` | Исключает `node_modules`, `dist` и др. из контекста сборки. |
