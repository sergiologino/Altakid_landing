import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import heroImage from "@assets/generated_images/happy_mother_and_son_looking_at_phone.png";
import parentScreen from "@assets/parent_screen_1763735332930.png";
import { APP_RUSTORE_URL } from "@/lib/links";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-b from-purple-50 to-white">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-purple-100 shadow-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-accent"></span>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Выбор №1 в России
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
              Спокойствие родителей — <span className="text-primary">безопасность</span> детей
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              AltaKid помогает мягко ограничивать время в телефоне, блокировать опасный контент и знать, где находится ваш ребенок. Работает на Android и iOS.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="rounded-full text-base px-8 h-14 shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1 transition-all"
              >
                <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">
                  Попробовать бесплатно
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full text-base h-14 border-2 hover:bg-secondary/50"
              >
                <a href="#how-it-works">Как это работает</a>
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                <span>100% базовые функции бесплатно навсегда и без рекламы</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                <span>Полный Премиум 1632 руб в ГОД</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white">
              <img 
                src={heroImage} 
                alt="Счастливые мама и ребёнок смотрят в телефон" 
                loading="eager"
                decoding="async"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              
              {/* Floating UI Mockup Overlay */}
              <motion.div 
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -bottom-12 -left-6 w-48 md:w-64 rounded-[2rem] border-4 border-white shadow-2xl overflow-hidden hidden sm:block rotate-[-6deg] hover:rotate-0 transition-transform duration-500"
              >
                 <img
                   src={parentScreen}
                   alt="Интерфейс приложения AltaKid (экран родителя)"
                   loading="lazy"
                   decoding="async"
                   className="w-full h-auto"
                 />
              </motion.div>

              <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 transition={{ delay: 1, type: "spring" }}
                 className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg flex items-center gap-2"
              >
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                       {["A", "M", "K"][i-1]}
                     </div>
                   ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                  <span className="text-xs font-medium">50k+ родителей</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
