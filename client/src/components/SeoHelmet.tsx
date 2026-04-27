import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { absUrl } from "@/lib/siteOrigin";
import { getDefaultOgImagePath, getSeoByPath } from "@/seo/loadPagesSeo";

export function SeoHelmet() {
  const { pathname } = useLocation();
  const meta = getSeoByPath(pathname);
  if (!meta) {
    return null;
  }
  const canonical = absUrl(pathname);
  const ogImage = absUrl(getDefaultOgImagePath());

  return (
    <Helmet prioritizeSeoTags>
      <html lang="ru" />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta property="og:type" content="website" />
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
    </Helmet>
  );
}
