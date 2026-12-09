import { Link, useParams } from "react-router-dom";
import NotFoundPage from "./not-found-page";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getSeoByPath } from "@/seo/loadPagesSeo";
import { featureArticles, isFeatureSlug } from "@/content/featureArticles";
import { featureScreenBySlug } from "@/lib/appScreens";
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";
import { ImageLightbox } from "@/components/ImageLightbox";

const relatedFeatures = {
  "ekrannoe-vremya": ["raspisanie-blokirovki", "blokirovka-prilozhenij"],
  "blokirovka-prilozhenij": ["raspisanie-blokirovki"],
  "raspisanie-blokirovki": ["blokirovka-prilozhenij"],
  geolokatsiya: [],
  "zaschita-zreniya": [],
};

export default function FeatureArticlePage() {
  const { slug = "" } = useParams();
  if (!isFeatureSlug(slug)) {
    return <NotFoundPage />;
  }
  const path = `/funkcii/${slug}` as const;
  const meta = getSeoByPath(path);
  if (!meta) {
    return <NotFoundPage />;
  }
  const content = featureArticles[slug];
  const hero = featureScreenBySlug[slug];
  const articleJson = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.h1,
    url: absUrl(path),
    inLanguage: "ru-RU",
    isPartOf: { "@type": "WebSite", name: "AltaKid", url: absUrl("/") },
  };

  return (
    <article className="pt-28 pb-20">
      <JsonLd data={articleJson} />
      <div className="container mx-auto px-4 max-w-3xl">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Главная</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/funkcii">Возможности</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{meta.h1}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          {meta.h1}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          {meta.description}
        </p>

        <div className="mb-10 flex justify-center">
          <div className="w-full max-w-[min(100%,300px)] overflow-hidden rounded-2xl border border-border/50 bg-zinc-100 shadow-md">
            <ImageLightbox
              src={hero.src}
              alt={hero.alt}
              className="w-full"
              imgClassName="w-full h-auto max-h-[min(480px,55vh)] object-contain object-top"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <p className="text-lg text-foreground/90 leading-relaxed mb-10">{content.intro}</p>

        {content.blocks.map((block) => (
          <section key={block.h2} className="mb-10">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-4">{block.h2}</h2>
            {block.paragraphs.map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed mb-4 last:mb-0">
                {para}
              </p>
            ))}
          </section>
        ))}

        <p className="text-sm text-muted-foreground border-t border-border pt-8">
          {relatedFeatures[slug].map((relatedSlug) => {
            const relatedPath = `/funkcii/${relatedSlug}`;
            return (
              <span key={relatedSlug}>
                <Link to={relatedPath} className="text-primary font-medium hover:underline">
                  {getSeoByPath(relatedPath)?.h1}
                </Link>
                {" · "}
              </span>
            );
          })}
          <Link to="/funkcii" className="text-primary font-medium hover:underline">
            Все возможности
          </Link>
          {" · "}
          <Link to="/" className="text-primary font-medium hover:underline">
            На главную
          </Link>
        </p>
      </div>
    </article>
  );
}
