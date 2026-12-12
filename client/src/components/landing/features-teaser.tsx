import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Lock, Eye } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import { FamilyControls } from "@/components/landing/family-controls";
import { appScreens } from "@/lib/appScreens";
import { PARENTAL_CONTROL_REVIEW_PATH } from "@/lib/links";

const items = [
  {
    to: "/funkcii/blokirovka-prilozhenij",
    title: "Блокировка приложений",
    blurb: "Закройте доступ к TikTok, отдельным соцсетям и играм в «Статистике». Блокировка действует даже на разблокированном телефоне.",
    icon: Lock,
    screen: appScreens.parentAppBlock,
  },
  {
    to: "/funkcii/ekrannoe-vremya",
    title: "Экранное время",
    blurb: "Ребёнок видит, сколько времени осталось до конца блокировки.",
    icon: Clock,
    screen: appScreens.childBlockTimer,
  },
  {
    to: "/funkcii/geolokatsiya",
    title: "Геолокация",
    blurb: "Местоположение ребёнка, статус связи и заряд его телефона.",
    icon: MapPin,
    screen: appScreens.parentLocation,
  },
  {
    to: "/funkcii/zaschita-zreniya",
    title: "Защита зрения",
    blurb: "Экран блокируется, если телефон слишком близко; после отодвигания снова разблокируется.",
    icon: Eye,
    screen: appScreens.parentRestrictions,
  },
];

export function FeaturesTeaser() {
  return (
    <section id="features" className="py-24 relative bg-gradient-to-b from-white/95 to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
            Возможности AltaKid
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 sm:items-stretch">
          {items.map((item, i) => (
            <motion.div
              key={item.to}
              initial={{ y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-border/60 bg-white shadow-sm transition-all hover:border-primary/25 hover:shadow-xl sm:max-w-none"
            >
              <div className="relative mx-auto w-[65%] max-w-[220px] shrink-0 overflow-hidden bg-muted/20 sm:mx-0 sm:w-full sm:max-w-none">
                <div className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-primary shadow backdrop-blur sm:left-3 sm:top-3 sm:h-10 sm:w-10">
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                </div>
                <ImageLightbox
                  src={item.screen.src}
                  alt={item.screen.alt}
                  className="block w-full"
                  imgClassName="h-auto max-h-[min(200px,42vh)] w-full object-contain object-top sm:max-h-[min(220px,38vh)]"
                />
              </div>
              <Link
                to={item.to}
                className="group flex flex-col gap-1.5 p-4 sm:p-5"
              >
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.blurb}
                </p>
                <span className="mt-1 inline-flex items-center text-sm font-semibold text-primary">
                  Подробнее
                  <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 sm:mt-14">
          <FamilyControls />
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-center">
          <Link
            to="/funkcii"
            className="inline-flex items-center text-primary font-semibold hover:underline underline-offset-4"
          >
            Смотреть все возможности
            <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
          <Link
            to={PARENTAL_CONTROL_REVIEW_PATH}
            className="inline-flex items-center text-primary font-semibold hover:underline underline-offset-4"
          >
            Сравнить 5 приложений
            <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
