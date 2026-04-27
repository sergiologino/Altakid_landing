import { Link, Navigate, useParams } from "react-router-dom";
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
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";
import { photos } from "@/lib/photoUrls";

const heroBySlug: Record<string, { src: string; alt: string }> = {
  "ekrannoe-vremya": { src: photos.screenTime, alt: "Руки с смартфоном: настройка лимитов экранного времени для ребёнка" },
  geolokatsiya: { src: photos.geoMap, alt: "Вид на город сверху: геолокация в родительском приложении" },
  "blokirovka-prilozhenij": { src: photos.lockDevice, alt: "Экран телефона с замком: блокировка приложений" },
  "zaschita-zreniya": { src: photos.childReading, alt: "Ребёнок в безопасной дистанции от экрана: зрение и гигиена" },
};

export default function FeatureArticlePage() {
  const { slug = "" } = useParams();
  if (!isFeatureSlug(slug)) {
    return <Navigate to="/funkcii" replace />;
  }
  const path = `/funkcii/${slug}` as const;
  const meta = getSeoByPath(path);
  if (!meta) {
    return <Navigate to="/funkcii" replace />;
  }
  const content = featureArticles[slug];
  const hero = heroBySlug[slug];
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

        <div className="rounded-2xl overflow-hidden border mb-10 aspect-[16/9] max-h-[320px]">
          <img
            src={hero.src}
            width={1000}
            height={600}
            alt={hero.alt}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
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
