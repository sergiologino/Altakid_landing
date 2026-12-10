import { useLocation } from "react-router-dom";
import { absUrl } from "@/lib/siteOrigin";
import { getDefaultOgImagePath, getSeoByPath } from "@/seo/loadPagesSeo";
import { JsonLd } from "@/components/JsonLd";

export function RouteMetadata() {
  const { pathname } = useLocation();
  const meta = getSeoByPath(pathname);
  if (!meta) {
    return (
      <>
        <title>Страница не найдена — AltaKid</title>
        <meta name="robots" content="noindex,follow" />
      </>
    );
  }
  const canonical = absUrl(meta.path);
  const ogImage = absUrl(meta.ogImage ?? getDefaultOgImagePath());
  const breadcrumbs = [{ name: "Главная", item: absUrl("/") }];
  if (meta.path.startsWith("/funkcii/")) {
    breadcrumbs.push({ name: "Возможности", item: absUrl("/funkcii") });
  }
  breadcrumbs.push({ name: meta.h1, item: canonical });

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta property="og:type" content={meta.ogType ?? "website"} />
      <meta property="og:site_name" content="AltaKid" />
      <meta property="og:locale" content="ru_RU" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={meta.h1} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="author" content="AltaKid" />
      <meta name="application-name" content="AltaKid" />
      {meta.path !== "/" && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map(({ name, item }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item,
          })),
        }} />
      )}
    </>
  );
}
