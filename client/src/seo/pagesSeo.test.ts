import { describe, expect, it } from "vitest";
import pagesData from "../../seo/pages.seo.json";
import { FEATURE_SLUGS } from "@/content/featureArticles";

describe("pages.seo.json", () => {
  it("has unique paths and required fields", () => {
    const paths = pagesData.pages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of pagesData.pages) {
      expect(p.title.length).toBeGreaterThan(10);
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.h1.length).toBeGreaterThan(5);
      expect(p.path.startsWith("/")).toBe(true);
    }
  });

  it("keeps every feature route in the prerender manifest", () => {
    const paths = pagesData.pages.map((page) => page.path);
    expect(paths.filter((path) => path.startsWith("/funkcii/")).sort()).toEqual(
      FEATURE_SLUGS.map((slug) => `/funkcii/${slug}`).sort(),
    );
  });

  it("includes core marketing routes", () => {
    const paths = pagesData.pages.map((p) => p.path);
    for (const required of ["/", "/dlya-iphone", "/funkcii", "/kak-eto-rabotaet"]) {
      expect(paths).toContain(required);
    }
  });
});
