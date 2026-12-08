import { motion } from "framer-motion";
import { setupSteps } from "@/content/setupSteps";
import { TRIAL_DAYS } from "@/lib/links";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Как это работает
          </h2>
          <p className="text-lg text-muted-foreground">
            Первые {TRIAL_DAYS} дней доступны все функции, чтобы проверить совместимость детского телефона.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {setupSteps.map((step, i) => (
            <motion.li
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
                  <step.icon className="w-6 h-6 text-white" aria-hidden />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
