import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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
import { FamilyControls } from "@/components/landing/family-controls";

const cards = [
  {
    to: "/funkcii/blokirovka-prilozhenij",
    title: "Блокировка приложений",
    text: "Блокируйте выбранные игры и соцсети в разделе «Статистика». Запрет действует постоянно, даже когда телефон разблокирован.",
    screen: appScreens.parentAppBlock,
  },
  {
    to: "/funkcii/ekrannoe-vremya",
    title: "Экранное время",
    text: "На заблокированном телефоне ребёнок видит обратный отсчёт до конца ограничения.",
    screen: appScreens.childBlockTimer,
  },
  { to: "/funkcii/geolokatsiya", title: "Геолокация", text: "Местоположение ребёнка, статус связи и заряд его телефона.", screen: appScreens.parentLocation },
  {
    to: "/funkcii/zaschita-zreniya",
    title: "Защита зрения",
    text: "Блокировка экрана при близком расстоянии; разблокировка, когда ребёнок отодвинет телефон.",
    screen: appScreens.parentRestrictions,
  },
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
      {/*
        Рамка в фирменных сине-фиолетовых тонах + общая тень; картинка по размеру превью без лишнего «ящика».
      */}
      <div
        className={cn(
          "w-fit max-w-[min(68vw,280px)] sm:max-w-[min(90vw,320px)] lg:max-w-[min(432px,36vw)]",
          "rounded-[1.85rem] lg:rounded-[2.45rem]",
          "border border-primary/50",
          "bg-gradient-to-br from-primary/[0.08] via-transparent to-fuchsia-500/[0.06]",
          "p-[1px]",
          "shadow-[0_26px_54px_-14px_rgba(79,70,229,0.32),0_12px_28px_-14px_rgba(124,58,237,0.2)]",
          "transition-[transform,box-shadow] duration-300 ease-out",
          "hover:-translate-y-2 hover:shadow-[0_36px_72px_-18px_rgba(79,70,229,0.38),0_16px_36px_-16px_rgba(147,51,234,0.24)]"
        )}
      >
        <ImageLightbox
          src={c.screen.src}
          alt={c.screen.alt}
          className={cn(
            "w-full overflow-hidden rounded-[inherit] shadow-none ring-0",
            "border-0"
          )}
          imgClassName={cn(
            "block h-auto w-auto max-w-full rounded-[inherit]",
            "max-h-[min(52vh,420px)] lg:max-h-[min(62vh,540px)]"
          )}
        />
      </div>
    </div>
  );

  const copy = (
    <div
      className={cn(
        "flex max-w-md flex-col gap-3 lg:max-w-xl lg:gap-4",
        !imageOnLeft && "lg:ml-auto lg:items-end lg:text-right"
      )}
    >
      <h2 className="text-2xl font-bold text-foreground lg:text-[1.75rem] lg:leading-snug">
        <Link to={c.to} className="transition-colors hover:text-primary">
          {c.title}
        </Link>
      </h2>
      <p
        className={cn(
          "text-[15px] leading-relaxed text-muted-foreground lg:text-lg",
          !imageOnLeft && "lg:text-right"
        )}
      >
        {c.text}
      </p>
      <div className={cn(!imageOnLeft && "lg:self-end")}>
        <Link
          to={c.to}
          className="inline-flex items-center text-sm font-semibold text-primary hover:underline lg:text-base"
        >
          Читать
          <ArrowRight className="ml-1 h-4 w-4 lg:h-[1.125rem] lg:w-[1.125rem]" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 lg:max-w-[min(77rem,94vw)] lg:grid-cols-2 lg:gap-x-[4.5rem] lg:gap-y-0">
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
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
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

        <div className="mx-auto mb-16 max-w-3xl text-center sm:text-left lg:mb-20 lg:max-w-4xl">
          <h1 className="mb-6 text-4xl font-heading font-bold text-foreground md:text-5xl lg:text-[3.25rem] lg:leading-tight">
            {meta.h1}
          </h1>
          <p className="text-xl leading-relaxed text-muted-foreground lg:text-2xl lg:leading-relaxed">
            {meta.description}
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 lg:max-w-[min(77rem,94vw)] lg:gap-24">
          {cards.map((c, i) => (
            <FeatureRow key={c.to} c={c} imageOnLeft={i % 2 === 0} />
          ))}
        </div>
        <section className="mt-16 lg:mt-24" aria-labelledby="family-controls-heading">
          <h2 id="family-controls-heading" className="mb-8 text-center text-3xl font-heading font-bold text-foreground">
            Расписание и связь с ребёнком
          </h2>
          <FamilyControls />
        </section>
      </div>
    </article>
  );
}
