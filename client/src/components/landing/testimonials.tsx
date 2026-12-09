import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FAMILY_ACCOUNT_DESCRIPTION, formatSubscriptionPrice, subscriptionPlans } from "@/content/subscriptionPlans";
import { APP_REVIEWS_URL, APP_RUSTORE_URL, TRIAL_DAYS, WEB_PARENT_APP_URL } from "@/lib/links";

export function TrialSection() {
  return (
    <section id="tarify" className="scroll-mt-24 border-y border-border/60 bg-secondary/30 py-16">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="mb-4 text-3xl font-heading font-bold">Тарифы и пробный период</h2>
        <p className="mb-4 leading-relaxed text-muted-foreground">
          Новому родительскому аккаунту доступны {TRIAL_DAYS} дней пробного периода. За это время можно проверить
          совместимость телефона ребёнка и попробовать функции подписки.
        </p>
        <p className="mb-6 leading-relaxed text-muted-foreground">
          После пробного периода для полного доступа можно выбрать семейную подписку на месяц или на год.
        </p>
        <dl className="mb-6 grid gap-3 sm:grid-cols-2">
          {subscriptionPlans.map(({ name, period, price }) => (
            <div key={period} className="rounded-2xl border border-border/60 bg-white px-5 py-4">
              <dt className="font-medium text-foreground">{name}</dt>
              <dd className="mt-1">
                <span className="text-2xl font-bold text-foreground">{formatSubscriptionPrice(price)}</span>
                {" "}<span className="text-sm text-muted-foreground">за {period}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mb-6 font-medium text-foreground">{FAMILY_ACCOUNT_DESCRIPTION}</p>
        <Button asChild variant="outline" className="rounded-full">
          <a href={WEB_PARENT_APP_URL}>Посмотреть тарифы в кабинете</a>
        </Button>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 pt-12">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="mb-3 text-2xl font-heading font-bold">Отзывы об AltaKid</h2>
        <a href={APP_REVIEWS_URL} className="font-medium text-primary underline underline-offset-4">
          Читать отзывы пользователей в RuStore
        </a>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section id="download" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             {/* Abstract pattern overlay */}
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="2" fill="currentColor"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dots)"/>
             </svg>
          </div>
          
          <motion.div
            initial={{ scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Начните заботиться о цифровом здоровье ребенка сегодня</h2>
            <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
              {TRIAL_DAYS} дней полного доступа: убедитесь, что детский гаджет подходит, а функции — на месте, затем
              оформите подписку. Приложение — в RuStore; родитель может начать в веб-кабинете или с телефона.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="h-16 px-8 rounded-xl bg-white text-primary hover:bg-gray-100 hover:scale-105 transition-all shadow-lg text-lg font-bold"
              >
                <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">
                  Скачать в RuStore
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-16 px-8 rounded-xl border-2 border-white/40 text-white bg-white/10 hover:bg-white/20 text-lg font-bold"
              >
                <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer">
                  Войти в веб-кабинет (iPhone)
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
