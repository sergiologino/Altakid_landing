import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";
import article from "@/content/parental-control-2026.html?raw";
import "./parental-control-review-page.css";

export const parentalControlReviewPath = "/stati/roditelskiy-kontrol-2026";

export default function ParentalControlReviewPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Топ-5 приложений для родительского контроля в России в 2026 году",
          mainEntityOfPage: absUrl(parentalControlReviewPath),
          datePublished: "2026-12-10",
          dateModified: "2026-12-11",
          inLanguage: "ru-RU",
          image: absUrl("/article-images/roditelskiy-kontrol-2026/altakid-family.webp"),
          author: { "@type": "Organization", name: "Команда AltaKid", url: absUrl("/") },
          publisher: { "@type": "Organization", name: "ООО «Альтакод»", url: absUrl("/") },
        }}
      />
      <article className="parental-review" dangerouslySetInnerHTML={{ __html: article }} />
    </>
  );
}
