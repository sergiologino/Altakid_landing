import pagesData from "../../seo/pages.seo.json";

export type SeoPageEntry = (typeof pagesData)["pages"][number];

export function getPagesSeoList(): SeoPageEntry[] {
  return pagesData.pages;
}

export function getSeoByPath(pathname: string): SeoPageEntry | undefined {
  let p = pathname || "/";
  if (p.length > 1 && p.endsWith("/")) {
    p = p.slice(0, -1);
  }
  return getPagesSeoList().find((x) => x.path === p);
}

export function getDefaultOgImagePath(): string {
  return pagesData.defaultOgImage;
}
