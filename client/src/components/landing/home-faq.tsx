import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TRIAL_DAYS } from "@/lib/links";

const faqItems: { q: string; a: string }[] = [
  {
    q: "Почему у ребёнка только Android, а у меня iPhone?",
    a: "Сейчас детский агент и политика магазинов рассчитаны на Android. Родителю с iPhone доступен веб-кабинет в браузере (web.altakid.ru) с теми же сценариями управления.",
  },
  {
    q: "Где взять приложение для ребёнка?",
    a: "Сначала зарегистрируйтесь как родитель. Затем скачайте AltaKid из RuStore на Android ребёнка, выдайте разрешения и отсканируйте QR-код с экрана родителя. После привязки настройте профиль ребёнка.",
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
    q: "Нужен ли App Store на стороне родителя?",
    a: "Нет. Для iPhone используйте веб-версию. Установка дополнительного «родительского» приложения из App Store в этой модели не требуется.",
  },
  {
    q: "Сколько стоит и есть ли пробный период?",
    a: `Предусмотрены ${TRIAL_DAYS} дней полного доступа, чтобы убедиться в совместимости гаджета и в работе всех функций. Несколько детей в одной семье — в рамках одного тарифа. Детали подписки — в кабинете.`,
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
        <p className="text-center text-muted-foreground mb-10">
          Краткие ответы для поиска и нейро-помощников: модель iPhone + Android, веб-кабинет и детский телефон.
        </p>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, i) => (
            <AccordionItem key={i} value={`q-${i}`} className="border-border/80">
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-[15px]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
