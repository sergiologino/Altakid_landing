import { motion } from "framer-motion";
import {
  Download,
  QrCode,
  SlidersHorizontal,
  Smartphone,
  UserPlus,
  Users,
} from "lucide-react";
import { TRIAL_DAYS } from "@/lib/links";

const steps = [
  {
    icon: <Smartphone className="w-6 h-6 text-white" />,
    title: "Родитель ставит себе",
    text: "Установите приложение из RuStore или откройте веб-кабинет web.altakid.ru — что удобнее; порядок не важен.",
    color: "bg-primary",
  },
  {
    icon: <UserPlus className="w-6 h-6 text-white" />,
    title: "Добавляет ребёнка",
    text: "Создайте профиль ребёнка в учётной записи родителя — в приложении или в браузере.",
    color: "bg-violet-600",
  },
  {
    icon: <Download className="w-6 h-6 text-white" />,
    title: "Ставит на телефон ребёнка",
    text: "Скачайте AltaKid на Android ребёнка из RuStore и войдите в сценарий привязки.",
    color: "bg-sky-500",
  },
  {
    icon: <QrCode className="w-6 h-6 text-white" />,
    title: "Сканирование QR",
    text: "На устройстве ребёнка отсканируйте QR-код с экрана родителя — так происходит сопряжение.",
    color: "bg-emerald-600",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "Сколько угодно детей",
    text: "Добавляйте детей в одной подписке: тариф единый на семью, без отдельной оплаты за каждого.",
    color: "bg-amber-600",
  },
  {
    icon: <SlidersHorizontal className="w-6 h-6 text-white" />,
    title: "Правила для каждого",
    text: "Настраивайте лимиты, гео, блокировки и режимы отдельно под каждого ребёнка.",
    color: "bg-fuchsia-600",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Как это работает
          </h2>
          <p className="text-lg text-muted-foreground">
            Сначала родитель, затем дети и сопряжение по QR. Первые {TRIAL_DAYS} дней — полный доступ, чтобы
            убедиться, что гаджет совместим и все функции работают.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold text-muted-foreground w-6">{i + 1}.</span>
                <div
                  className={`w-10 h-10 rounded-xl ${step.color} flex items-center justify-center shadow-md`}
                >
                  {step.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
