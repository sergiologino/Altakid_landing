import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Lock, Eye } from "lucide-react";
import { photos } from "@/lib/photoUrls";

const items = [
  {
    to: "/funkcii/ekrannoe-vremya",
    title: "Экранное время",
    blurb: "Дневные лимиты и договорённости, видимые в профиле ребёнка.",
    icon: Clock,
    img: photos.screenTime,
    alt: "Смартфон в руках: семья настраивает лимит экранного времени",
  },
  {
    to: "/funkcii/geolokatsiya",
    title: "Геолокация",
    blurb: "Карта и положение устройства — из приложения или веб-кабинета.",
    icon: MapPin,
    img: photos.geoMap,
    alt: "Смартфон с картой: геолокация ребёнка в родительском приложении",
  },
  {
    to: "/funkcii/blokirovka-prilozhenij",
    title: "Блокировка приложений",
    blurb: "Школа, сон, фокус — отключайте отвлечения по расписанию.",
    icon: Lock,
    img: photos.lockDevice,
    alt: "Телефон с блокировкой: родитель Ограничил приложения на устройстве ребёнка",
  },
  {
    to: "/funkcii/zaschita-zreniya",
    title: "Защита зрения",
    blurb: "Напоминания о дистанции и бережный режим к длительным сессиям.",
    icon: Eye,
    img: photos.childReading,
    alt: "Ребёнок с книгой и планшетом: цифровая гигиена и зрение",
  },
];

export function FeaturesTeaser() {
  return (
    <section id="features" className="py-24 relative bg-gradient-to-b from-white to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
            Всё в одной экосистеме
          </h2>
          <p className="text-lg text-muted-foreground">
            Ключевое на главной — детальные материалы на отдельных страницах.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <Link
                to={item.to}
                className="group block h-full rounded-3xl overflow-hidden border border-border/60 bg-white shadow-sm hover:shadow-xl hover:border-primary/25 transition-all duration-300"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={item.img}
                    width={800}
                    height={640}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center shadow text-primary">
                    <item.icon className="w-5 h-5" aria-hidden />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.blurb}</p>
                  <span className="inline-flex items-center text-sm font-semibold text-primary">
                    Подробнее
                    <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/funkcii"
            className="inline-flex items-center text-primary font-semibold hover:underline underline-offset-4"
          >
            Смотреть все возможности
            <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
