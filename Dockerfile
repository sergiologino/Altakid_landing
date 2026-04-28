#
# Multi-stage Docker build for a static Vite landing.
#
# Build-time SEO vars (optional):
# - VITE_SITE_URL
# - VITE_GOOGLE_SITE_VERIFICATION
# - VITE_YANDEX_VERIFICATION
#
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_SITE_URL
ARG VITE_GOOGLE_SITE_VERIFICATION
ARG VITE_YANDEX_VERIFICATION

ENV NODE_ENV=production
ENV VITE_SITE_URL=${VITE_SITE_URL}
ENV VITE_GOOGLE_SITE_VERIFICATION=${VITE_GOOGLE_SITE_VERIFICATION}
ENV VITE_YANDEX_VERIFICATION=${VITE_YANDEX_VERIFICATION}

RUN npm run build

FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

STOPSIGNAL SIGQUIT
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1


