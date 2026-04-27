import { motion } from "framer-motion";
import { MonitorSmartphone, ArrowRight, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { WEB_PARENT_APP_URL } from "@/lib/links";
import { appScreens } from "@/lib/appScreens";
import { ImageLightbox } from "@/components/ImageLightbox";

export function IphoneForParentsSection() {
  return (
    <section
      className="relative py-16 md:py-20 overflow-hidden border-y border-primary/10 bg-gradient-to-br from-violet-600/5 via-white to-fuchsia-500/10"
      aria-labelledby="iphone-web-heading"
    >
      <div className="absolute inset-0 mesh-bg pointer-events-none opacity-40" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-primary/15 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm">
              <Apple className="w-4 h-4" aria-hidden />
              Для родителей с iPhone
            </div>
            <h2 id="iphone-web-heading" className="text-3xl md:text-4xl font-heading font-bold text-foreground leading-tight">
              Полноценный кабинет в браузере —{" "}
              <span className="text-primary">без установки с App Store</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Установить родительское приложение из магазина Apple для этой модели продукта нельзя — зато есть{" "}
              <strong>веб-кабинет</strong> на <span className="whitespace-nowrap">web.altakid.ru</span>: вход по почте или через Google, те же
              лимиты, карта, статистика и блокировки, что в приложении на Android.{" "}
              <strong>Телефон ребёнка — только на Android</strong>; приложение сейчас распространяется через <strong>RuStore</strong>.
            </p>
            <ul className="space-y-3 text-foreground/90">
              <li className="flex gap-3">
                <MonitorSmartphone className="w-5 h-5 shrink-0 text-primary mt-0.5" aria-hidden />
                <span>Одна учётная запись: и мобильный веб, и веб на компьютере — как удобно семье.</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="rounded-full font-bold shadow-lg shadow-primary/20"
              >
                <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer">
                  Открыть web.altakid.ru
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-2">
                <Link to="/dlya-iphone">Подробнее про веб-версию</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-zinc-100 shadow-2xl ring-1 ring-primary/10">
              <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10 bg-gradient-to-t from-black/65 to-transparent p-5 text-white">
                <p className="text-sm font-medium">Родительское приложение · веб такой же по сценариям</p>
              </div>
              <ImageLightbox
                src={appScreens.parentStatistics.src}
                alt={appScreens.parentStatistics.alt}
                className="w-full"
                imgClassName="w-full h-auto max-h-[min(400px,48vh)] object-contain object-top"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
