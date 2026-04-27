import { Link } from "react-router-dom";
import { Clock, MapPin, Lock, Eye, ArrowRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getSeoByPath } from "@/seo/loadPagesSeo";
import { appScreens } from "@/lib/appScreens";
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";
import { ImageLightbox } from "@/components/ImageLightbox";
import { cn } from "@/lib/utils";

const cards = [
  { to: "/funkcii/ekrannoe-vremya", title: "Экранное время", text: "Лимиты, расписания, прозрачный остаток времени.", icon: Clock, screen: appScreens.parentStatistics },
  { to: "/funkcii/geolokatsiya", title: "Геолокация", text: "Карта, место ребёнка, единая логика в приложении и веб-кабинете.", icon: MapPin, screen: appScreens.parentLocation },
  { to: "/funkcii/blokirovka-prilozhenij", title: "Блокировка приложений", text: "Режимы, списки, сценарий «нужно сфокусироваться».", icon: Lock, screen: appScreens.childLocked },
  { to: "/funkcii/zaschita-zreniya", title: "Защита зрения", text: "Блокировка экрана при близком расстоянии; разблокировка, когда ребёнок отодвинет телефон.", icon: Eye, screen: appScreens.visionPromo },
];

function FeatureRow({
  c,
  imageOnLeft,
}: {
  c: (typeof cards)[0];
  imageOnLeft: boolean;
}) {
  const frame = (
    <div
      className={cn(
        "flex w-full justify-center",
        imageOnLeft ? "lg:justify-end" : "lg:justify-start"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/50 bg-zinc-100/80 shadow-sm",
          "w-[min(68%,280px)] sm:w-[min(90%,320px)] lg:w-full lg:max-w-[300px]"
        )}
      >
        <div className="absolute left-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-primary shadow sm:h-12 sm:w-12">
          <c.icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <ImageLightbox
          src={c.screen.src}
          alt={c.screen.alt}
          className="w-full"
          imgClassName="h-auto max-h-[min(52vh,420px)] w-full object-contain object-top"
        />
      </div>
    </div>
  );

  const copy = (
    <div
      className={cn(
        "flex max-w-md flex-col gap-3",
        !imageOnLeft && "lg:ml-auto lg:items-end lg:text-right"
      )}
    >
      <h2 className="text-2xl font-bold text-foreground">
        <Link to={c.to} className="transition-colors hover:text-primary">
          {c.title}
        </Link>
      </h2>
      <p
        className={cn(
          "text-[15px] leading-relaxed text-muted-foreground",
          !imageOnLeft && "lg:text-right"
        )}
      >
        {c.text}
      </p>
      <div className={cn(!imageOnLeft && "lg:self-end")}>
        <Link
          to={c.to}
          className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
        >
          Читать
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-x-14">
      {imageOnLeft ? (
        <>
          <div className="flex justify-center lg:justify-end">{frame}</div>
          <div className="flex justify-center lg:justify-start">{copy}</div>
        </>
      ) : (
        <>
          <div className="order-2 flex justify-center lg:order-1 lg:justify-end">{copy}</div>
          <div className="order-1 flex justify-center lg:order-2 lg:justify-start">{frame}</div>
        </>
      )}
    </div>
  );
}

export default function FeaturesHubPage() {
  const meta = getSeoByPath("/funkcii")!;
  const webPage = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: meta.title,
    url: absUrl("/funkcii"),
  };

  return (
    <article className="pt-28 pb-20">
      <JsonLd data={webPage} />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <Breadcrumb className="mb-8 max-w-3xl">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Главная</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Возможности</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mx-auto mb-16 max-w-3xl text-center sm:text-left">
          <h1 className="mb-6 text-4xl font-heading font-bold text-foreground md:text-5xl">
            {meta.h1}
          </h1>
          <p className="text-xl leading-relaxed text-muted-foreground">{meta.description}</p>
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 lg:gap-20">
          {cards.map((c, i) => (
            <FeatureRow key={c.to} c={c} imageOnLeft={i % 2 === 0} />
          ))}
        </div>
      </div>
    </article>
  );
}
