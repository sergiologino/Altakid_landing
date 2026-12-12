import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import parentScreen from "@assets/parent_screen_1763735332930.png";
import { APP_RUSTORE_URL, TRIAL_DAYS, WEB_PARENT_APP_URL } from "@/lib/links";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-br from-violet-50 via-fuchsia-50/40 to-white">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none mesh-bg opacity-90" />
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-72 h-72 bg-fuchsia-400/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-primary/15 shadow-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Ребёнок — Android · Родитель — Android, iPhone или веб
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-foreground leading-[1.1] mb-6">
              AltaKid — <span className="text-primary">родительский контроль</span> для Android ребёнка
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Настраивайте расписание, проверяйте местоположение и блокируйте отдельные приложения даже на разблокированном телефоне.
              Управляйте с Android или через <strong>веб-кабинет на iPhone и компьютере</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="rounded-full text-base px-8 h-14 shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1 transition-all"
              >
                <Link to="/kak-eto-rabotaet">
                  Подключить AltaKid
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full text-base h-14 border-2 border-primary/20 bg-white/80"
              >
                <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">Скачать в RuStore</a>
              </Button>
            </div>

            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>
                  {TRIAL_DAYS} дней полного доступа, чтобы проверить совместимость телефона и попробовать все функции. Затем можно выбрать тариф в кабинете.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>
                  Приложение в <a href={APP_RUSTORE_URL} className="underline underline-offset-2 hover:text-primary">RuStore</a> или веб-версия на{" "}
                  <a href={WEB_PARENT_APP_URL} className="underline underline-offset-2 hover:text-primary">web.altakid.ru</a>
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white ring-1 ring-primary/10">
              <img
                src="/images/landing/family-hero-800.webp"
                srcSet="/images/landing/family-hero-480.webp 480w, /images/landing/family-hero-800.webp 800w, /images/landing/family-hero-1200.webp 1200w"
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={1408}
                height={768}
                alt="Семья: мама и ребёнок смотрят на экран смартфона вместе дома"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/3] h-auto w-full object-cover"
              />

              <motion.div
                initial={{ y: 12 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -bottom-12 -left-6 hidden w-48 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl transition-transform duration-500 sm:block md:w-64 rotate-[-6deg] hover:rotate-0"
              >
                <img
                  src={parentScreen}
                  alt="Интерфейс родительского приложения AltaKid на экране смартфона"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
