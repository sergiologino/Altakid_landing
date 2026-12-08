import { Link } from "react-router-dom";
import { MonitorSmartphone } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getSeoByPath } from "@/seo/loadPagesSeo";
import { JsonLd } from "@/components/JsonLd";
import { absUrl } from "@/lib/siteOrigin";
import { APP_RUSTORE_URL, TRIAL_DAYS, WEB_PARENT_APP_URL } from "@/lib/links";
import { setupSteps } from "@/content/setupSteps";

export default function HowItWorksPage() {
  const meta = getSeoByPath("/kak-eto-rabotaet")!;
  const webPage = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: meta.h1,
    url: absUrl("/kak-eto-rabotaet"),
    description: meta.description,
    step: setupSteps.map(({ title, text }) => ({ "@type": "HowToStep", name: title, text })),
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
              <BreadcrumbPage>Как это работает</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          {meta.h1}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed mb-6">
          Полный доступ <strong>{TRIAL_DAYS} дней</strong> — чтобы проверить, что детский гаджет совместим
          с AltaKid и все нужные функции работают. Магазин приложений сейчас один: <strong>RuStore</strong>.
        </p>

        <h2 className="text-2xl font-bold mb-6">Пошагово</h2>
        <ol className="space-y-5 list-none pl-0">
          {setupSteps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 p-5 rounded-2xl border border-border/60 bg-gradient-to-r from-white to-secondary/20"
            >
              <div
                className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center text-white shadow shrink-0`}
              >
                <step.icon className="w-6 h-6" aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {i + 1}. {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mt-1">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-muted-foreground">
          Если в семье несколько детей, подключите каждый телефон к одной учётной записи. Тариф общий, правила для каждого ребёнка задаются отдельно.
        </p>

        <div className="mt-12 p-6 rounded-2xl bg-primary/5 border border-primary/15">
          <h3 className="font-bold text-foreground flex items-center gap-2 mb-3">
            <MonitorSmartphone className="w-5 h-5 text-primary" />
            Быстрые ссылки
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={WEB_PARENT_APP_URL}
                className="text-primary font-medium hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Войти в веб-кабинет
              </a>{" "}
              (в т.ч. с iPhone)
            </li>
            <li>
              <a
                href={APP_RUSTORE_URL}
                className="text-primary font-medium hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Скачать в RuStore
              </a>{" "}
              — единственный магазин приложения на сегодня
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
