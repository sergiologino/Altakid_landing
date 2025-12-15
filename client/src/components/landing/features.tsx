import { motion } from "framer-motion";
import { Clock, ShieldAlert, MapPin, Eye, Smartphone, Lock } from "lucide-react";
import locationScreen from "@assets/parent_location_screen_1763735332930.png";
import statsScreen from "@assets/parent_common_screen_1763735332930.png";
import childScreen from "@assets/child_screen_1763735332929.png";

export function Features() {
  const features = [
    {
      id: "control",
      icon: <Clock className="w-6 h-6 text-white" />,
      title: "Контроль экранного времени",
      description: "Установите ограничения на игры и социальные сети. Ребенок не просидит в телефоне весь день.",
      color: "bg-blue-500",
      image: statsScreen
    },
    {
      id: "location",
      icon: <MapPin className="w-6 h-6 text-white" />,
      title: "Где мой ребенок?",
      description: "Отслеживайте местоположение в реальном времени. История перемещений на карте уже в разработке.",
      color: "bg-green-500",
      image: locationScreen
    },
    {
      id: "block",
      icon: <Lock className="w-6 h-6 text-white" />,
      title: "Блокировка приложений",
      description: "Блокируйте нежелательные приложения или отключайте телефон на время уроков.",
      color: "bg-purple-500",
      image: childScreen
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Всё, что нужно для <span className="text-primary">цифровой гигиены</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            AltaKid объединяет все необходимые инструменты родительского контроля в одном простом приложении.
          </p>
        </div>

        <div className="grid gap-20">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-24`}
            >
              <div className="flex-1 space-y-6">
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center shadow-lg rotate-3`}>
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-bold text-foreground">{feature.title}</h3>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-3 mt-6">
                  {[1, 2, 3].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-foreground/80 font-medium">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                      </div>
                      {feature.id === "control" && ["Лимиты по дням недели (скоро)", "Статистика использования", "Мгновенная блокировка"][item-1]}
                      {feature.id === "location" && ["Точная геолокация", "Безопасные зоны (скоро)", "Уведомления о входе/выходе"][item-1]}
                      {feature.id === "block" && ["Блокировка на время школы", "Белый список необходимых приложений для безопасности", "Режим сна"][item-1]}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex-1 relative flex justify-center">
                <div className="relative w-64 md:w-72 aspect-[9/19] bg-gray-900 rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden">
                  <div className="absolute top-0 w-full h-6 bg-gray-900 z-20 flex justify-center">
                    <div className="w-20 h-4 bg-black rounded-b-xl"></div>
                  </div>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Decorative elements */}
                <div className={`absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-sm bg-gradient-to-tr from-${feature.color.replace('bg-', '')}/20 to-transparent rounded-full blur-3xl opacity-60`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
            <Eye className="w-10 h-10 text-blue-500 mb-4" />
            <h4 className="text-xl font-bold mb-2">Защита зрения</h4>
            <p className="text-muted-foreground">Приложение следит за расстоянием от глаз до экрана и предупреждает ребенка.</p>
          </div>
          <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
            <Smartphone className="w-10 h-10 text-purple-500 mb-4" />
            <h4 className="text-xl font-bold mb-2">Кроссплатформенность</h4>
            <p className="text-muted-foreground">Родитель может управлять с iOS или Android. Ребенок — на Android.</p>
          </div>
          <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow">
            <ShieldAlert className="w-10 h-10 text-red-500 mb-4" />
            <h4 className="text-xl font-bold mb-2">Важные функции под рукой</h4>
            <p className="text-muted-foreground">В сложной ситуации ребенок может позвонить родителям или отправить смс, снять фото/видео, записать звук.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
