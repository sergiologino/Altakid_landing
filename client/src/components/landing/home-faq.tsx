import { ChevronDown } from "lucide-react";
import { FAMILY_ACCOUNT_DESCRIPTION, formatSubscriptionPrice, subscriptionPlans } from "@/content/subscriptionPlans";
import { MIN_ANDROID_VERSION, TRIAL_DAYS } from "@/lib/links";

const faqItems: { q: string; a: string }[] = [
  {
    q: "Работает ли AltaKid, если у родителя iPhone, а у ребёнка Android?",
    a: `Да. На телефоне ребёнка нужен Android ${MIN_ANDROID_VERSION} или новее. Родитель с iPhone управляет AltaKid в браузере на web.altakid.ru.`,
  },
  {
    q: "Где взять приложение для ребёнка?",
    a: "На Android ребёнка войдите в RuStore под обычной учётной записью или зарегистрируйтесь в магазине. Скачайте AltaKid. Для привязки устройства выдайте разрешения и отсканируйте QR-код из приложения или веб-кабинета родителя. После привязки настройте профиль ребёнка.",
  },
  {
    q: "Какие данные нужны для подключения?",
    a: "Из личных данных при регистрации нужна только электронная почта родителя. После привязки телефона укажите имя или псевдоним ребёнка. Аватар можно добавить по желанию.",
  },
  {
    q: "Можно ли заблокировать TikTok, если телефон разблокирован?",
    a: "Да. В «Статистике» откройте меню рядом с TikTok и выберите «Заблокировать». Запрет действует независимо от расписания, пока родитель его не снимет.",
  },
  {
    q: "Действует ли расписание, если детский телефон без интернета?",
    a: "Да, если телефон ребёнка уже получил расписание. Для получения новых настроек устройству нужно выйти на связь.",
  },
  {
    q: "Как дозвониться до ребёнка, если его телефон на беззвучном?",
    a: "В AltaKid откройте карточку детского Android и включите громкость звонка на максимум. После подтверждения команды позвоните как обычно. В той же карточке можно проверить статус громкости и выключить звук перед уроком. Для передачи команды телефон должен быть на связи. Режим «Не беспокоить» может помешать включению звука.",
  },
  {
    q: "Сколько длится пробный период AltaKid?",
    a: `Новому родительскому аккаунту доступны ${TRIAL_DAYS} дней пробного периода. Затем для полного доступа можно выбрать подписку на месяц или на год.`,
  },
  {
    q: "Сколько стоит подписка AltaKid?",
    a: `Семейная подписка AltaKid стоит ${subscriptionPlans.map(({ price, period }) => `${formatSubscriptionPrice(price)} за ${period}`).join(" или ")}. ${FAMILY_ACCOUNT_DESCRIPTION}`,
  },
];

export function homeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function HomeFaq() {
  return (
    <section className="py-20 bg-white border-t border-border/60" id="faq" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 id="faq-heading" className="text-3xl font-heading font-bold text-center mb-4 text-foreground">
          Частые вопросы
        </h2>
        <div className="mt-8">
          {faqItems.map(({ q, a }) => (
            <details key={q} className="group border-b border-border/80">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-4 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
