import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { APP_RUSTORE_URL, TRIAL_DAYS, WEB_PARENT_APP_URL } from "@/lib/links";

export function Testimonials() {
  const reviews = [
    {
      name: "Елена С.",
      role: "Мама двух сыновей",
      text: "Наконец-то прекратились скандалы из-за телефона. Дети знают, что у них есть 2 часа в день, и сами планируют время. Спасибо AltaKid!",
      rating: 5
    },
    {
      name: "Дмитрий К.",
      role: "Папа 10-летней Алисы",
      text: "Очень удобная функция геолокации. Всегда знаю, дошла ли дочь до школы. Интерфейс простой и понятный, разобрался за 5 минут.",
      rating: 5
    },
    {
      name: "Мария В.",
      role: "Мама школьника",
      text: "Функция защиты зрения — просто находка! Сын постоянно держал телефон у самого носа, теперь экран блокируется, пока не отодвинет устройство.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Что говорят родители</h2>
          <p className="text-lg text-muted-foreground">Более 50,000 семей в России доверяют безопасность своих детей AltaKid.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-border"
            >
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-primary font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold text-foreground">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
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
            initial={{ opacity: 0, scale: 0.9 }}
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
