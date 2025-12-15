import { motion } from "framer-motion";
import { Smartphone, Link2, SlidersHorizontal, ShieldCheck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <Smartphone className="w-6 h-6 text-white" />,
      title: "Установите приложение",
      text: "Скачайте AltaKid на телефон ребёнка (Android) и на ваш телефон (Android или iOS).",
      color: "bg-primary",
    },
    {
      icon: <Link2 className="w-6 h-6 text-white" />,
      title: "Свяжите устройства",
      text: "Подключите профиль ребёнка за минуту — настройки начнут применяться сразу.",
      color: "bg-green-500",
    },
    {
      icon: <SlidersHorizontal className="w-6 h-6 text-white" />,
      title: "Настройте правила",
      text: "Лимиты времени, блокировка приложений, режим сна и полезные напоминания — всё в одном месте.",
      color: "bg-blue-500",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: "Контролируйте без конфликтов",
      text: "Смотрите статистику и местоположение, а ребёнок понимает понятные правила и границы.",
      color: "bg-purple-500",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Как это работает
          </h2>
          <p className="text-lg text-muted-foreground">
            Начать просто: установка и базовая настройка занимают несколько минут.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center shadow-lg mb-6`}
              >
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


