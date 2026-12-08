import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import heroImage from "@assets/generated_images/happy_mother_and_son_looking_at_phone.png";
import parentScreen from "@assets/parent_screen_1763735332930.png";
import { APP_RUSTORE_URL, TRIAL_DAYS } from "@/lib/links";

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
            initial={{ opacity: 0, y: 20 }}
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
              AltaKid: спокойствие родителей и <span className="text-primary">безопасность</span> детей
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Блокируйте отдельные приложения, даже когда телефон ребёнка разблокирован. Настраивайте расписание и смотрите геолокацию. Ребёнок использует{" "}
              <strong>Android</strong>; если у вас <strong>iPhone</strong>, управляйте правилами из{" "}
              <strong>браузера</strong> на web.altakid.ru — без установки из App Store.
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
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  {TRIAL_DAYS} дней полного доступа — проверка, что гаджет совместим и все функции работают
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Приложение в RuStore; далее — тариф (условия в кабинете)</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white ring-1 ring-primary/10">
              <img
                src={heroImage}
                alt="Семья: мама и ребёнок смотрят на экран смартфона вместе дома"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/3] h-auto w-full object-cover"
              />

              <motion.div
                initial={{ y: 40, opacity: 0 }}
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

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute top-6 right-6 bg-white/95 backdrop-blur px-4 py-2 rounded-xl shadow-lg flex items-center gap-2"
              >
                <div className="flex -space-x-2">
                  {["А", "М", "К"].map((letter, i) => (
                    <div
                      key={letter}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-200 to-fuchsia-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-violet-900"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-foreground/80">Десятки тысяч семей</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
