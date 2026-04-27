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
import { photos } from "@/lib/photoUrls";
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";

const cards = [
  { to: "/funkcii/ekrannoe-vremya", title: "Экранное время", text: "Лимиты, расписания, прозрачный остаток времени.", icon: Clock, img: photos.screenTime, alt: "Смартфон с таймером: родитель настраивает лимит экранного времени ребёнка" },
  { to: "/funkcii/geolokatsiya", title: "Геолокация", text: "Карта, место ребёнка, единая логика в приложении и веб-кабинете.", icon: MapPin, img: photos.geoMap, alt: "Карта и город: геолокация в родительском приложении" },
  { to: "/funkcii/blokirovka-prilozhenij", title: "Блокировка приложений", text: "Режимы, списки, сценарий «нужно сфокусироваться».", icon: Lock, img: photos.lockDevice, alt: "Заблокированные приложения на детском телефоне" },
  { to: "/funkcii/zaschita-zreniya", title: "Защита зрения", text: "Дистанция до экрана, напоминания, часть цифровой гигиены.", icon: Eye, img: photos.childReading, alt: "Ребёнок читает с планшетом: защита зрения" },
];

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
      <div className="container mx-auto px-4">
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

        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            {meta.h1}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{meta.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
          {cards.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group flex flex-col rounded-3xl border border-border/70 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/20 transition-all"
            >
              <div className="relative aspect-[16/10]">
                <img
                  src={c.img}
                  width={1000}
                  height={625}
                  alt={c.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/90 flex items-center justify-center text-primary shadow">
                  <c.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {c.title}
                </h2>
                <p className="text-muted-foreground flex-1 text-[15px] leading-relaxed">{c.text}</p>
                <span className="inline-flex items-center mt-4 text-sm font-semibold text-primary">
                  Читать
                  <ArrowRight className="ml-1 w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
