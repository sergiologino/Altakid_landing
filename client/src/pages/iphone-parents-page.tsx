import { Link } from "react-router-dom";
import { Apple, CheckCircle2, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { WEB_PARENT_APP_URL, APP_RUSTORE_URL, MIN_ANDROID_VERSION, TRIAL_DAYS } from "@/lib/links";
import { getSeoByPath } from "@/seo/loadPagesSeo";
import { appScreens } from "@/lib/appScreens";
import { ImageLightbox } from "@/components/ImageLightbox";
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";

export default function IphoneParentsPage() {
  const meta = getSeoByPath("/dlya-iphone")!;
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: meta.title,
    url: absUrl("/dlya-iphone"),
    isPartOf: { "@type": "WebSite", name: "AltaKid", url: absUrl("/") },
  };

  return (
    <article className="pt-28 pb-20">
      <JsonLd data={webPage} />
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
              <BreadcrumbPage>Веб для iPhone</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-wrap gap-2 mb-6 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary font-medium">
            <Apple className="w-3.5 h-3.5" />
            iPhone
          </span>
          <span>Ребёнок — Android {MIN_ANDROID_VERSION} и новее</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          {meta.h1}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed mb-10">{meta.description}</p>

        <div className="mb-12 flex justify-center">
          <div className="w-full max-w-[min(100%,360px)] overflow-hidden rounded-3xl border border-border/50 bg-zinc-100 shadow-lg">
            <ImageLightbox
              src={appScreens.parentLocation.src}
              alt={appScreens.parentLocation.alt}
              className="w-full"
              imgClassName="w-full h-auto max-h-[min(440px,50vh)] object-contain object-top"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Что доступно в веб-кабинете</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Войдите на <strong>web.altakid.ru</strong> по электронной почте, через Яндекс ID или VK ID. После привязки Android-устройства
          блокируйте отдельные приложения в «Статистике», настройте расписание для телефона и проверяйте его местоположение, связь и заряд.
        </p>
        <ul className="space-y-3 mb-10">
          {["До 10 режимов расписания на ребёнка", "Подтверждение получения расписания детским телефоном", "Проверка громкости звонка, включение максимальной громкости и беззвучного режима на детском Android", "Настройки звонков и доступа к MAX в профиле ребёнка"].map((t) => (
            <li key={t} className="flex gap-2 text-foreground/90">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              {t}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Резервная связь через MAX</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Если мобильный интернет ограничен «белыми списками», заранее подключённый резервный канал может передать команды
          блокировки, разблокировки и запрос местоположения, пока MAX доступен. Функция экспериментальная. Инструкция по подключению
          есть в профиле ребёнка в веб-кабинете.
        </p>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Что установить на устройства</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          На iPhone родителя достаточно открыть <strong>веб-кабинет</strong> в браузере. На телефон ребёнка с Android {MIN_ANDROID_VERSION} или новее
          установите приложение AltaKid из RuStore.
        </p>

        <div className="rounded-2xl bg-primary/5 border border-primary/15 p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex gap-3">
            <MonitorSmartphone className="w-8 h-8 text-primary shrink-0" />
            <div>
              <p className="font-bold text-foreground">Откройте кабинет</p>
              <p className="text-sm text-muted-foreground">web.altakid.ru</p>
            </div>
          </div>
          <Button asChild size="lg" className="rounded-full w-full sm:w-auto">
            <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer">
              Перейти в веб-кабинет
            </a>
          </Button>
        </div>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Ребёнок: установка</h2>
        <p className="text-muted-foreground mb-4">
          После регистрации скачайте AltaKid из <strong>RuStore</strong> на Android ребёнка и выдайте разрешения. Затем{" "}
          <Link to="/kak-eto-rabotaet" className="font-medium text-primary hover:underline">привяжите телефон по QR-коду</Link>{" "}
          и настройте детский профиль. Первые {TRIAL_DAYS} дней — полный доступ для проверки совместимости.
        </p>
        <Button asChild variant="outline" className="rounded-full">
          <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">
            Открыть в RuStore
          </a>
        </Button>
      </div>
    </article>
  );
}
