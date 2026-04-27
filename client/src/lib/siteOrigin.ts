/** Базовый origin сайта для canonical, og:url и JSON-LD. Берётся из VITE_SITE_URL. */
export function getSiteOrigin(): string {
  const raw = import.meta.env.VITE_SITE_URL;
  if (raw && typeof raw === "string") {
    const trimmed = raw.replace(/\/+$/, "");
    try {
      return new URL(trimmed).origin;
    } catch {
      /* fallthrough */
    }
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://altakid.ru";
}

export function absUrl(path: string): string {
  const base = getSiteOrigin();
  if (!path || path === "/") {
    return `${base}/`;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
