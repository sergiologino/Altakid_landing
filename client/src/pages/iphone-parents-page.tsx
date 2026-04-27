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
import { WEB_PARENT_APP_URL, APP_RUSTORE_URL, TRIAL_DAYS } from "@/lib/links";
import { getSeoByPath } from "@/seo/loadPagesSeo";
import { photos } from "@/lib/photoUrls";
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
          <span>Ребёнок — только Android</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          {meta.h1}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed mb-10">{meta.description}</p>

        <div className="rounded-3xl overflow-hidden border shadow-lg mb-12 aspect-[16/9] max-h-[380px]">
          <img
            src={photos.familySofa}
            width={1200}
            height={800}
            alt="Семья на диване с телефоном: родитель настраивает parental control с iPhone в браузере"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Что доступно в веб-кабинете</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Интерфейс на <strong>web.altakid.ru</strong> рассчитан на владельцев iPhone: вход по электронной почте, через Google, восстановление пароля, а также
          сценарии регистрации. После привязки детского Android-устройства вы настраиваете лимиты, смотрите карту, статистику и при необходимости блокируете
          отвлекающие приложения — в одной логике с Android-приложением для родителя.
        </p>
        <ul className="space-y-3 mb-10">
          {["Вход и регистрация в браузере", "Связь с детским Android-профилем", "Правила и уведомления в одной учётной записи"].map((t) => (
            <li key={t} className="flex gap-2 text-foreground/90">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              {t}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-heading font-bold mt-12 mb-4">Почему нет iOS-приложения в App Store</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Для ряда сценариев родительского контроля магазин Apple накладывает ограничения, которых нет на Android. Поэтому для родителей с iPhone выбрана
          <strong> веб-версия</strong> с полноценным кабинетом. Детский агент остаётся на Android, где требуется тесная интеграция с системой.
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
          Детский клиент для Android скачивайте в <strong>RuStore</strong> (других магазинов у приложения пока нет).
          Первые {TRIAL_DAYS} дней — полный доступ для проверки совместимости.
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
