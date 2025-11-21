import { motion } from "framer-motion";
import { AlertCircle, BatteryWarning, BookX } from "lucide-react";

export function ProblemSection() {
  const problems = [
    {
      icon: <BatteryWarning className="w-8 h-8 text-orange-500" />,
      text: "Ребенок не выпускает телефон из рук даже за едой и перед сном"
    },
    {
      icon: <BookX className="w-8 h-8 text-red-500" />,
      text: "Успеваемость в школе падает из-за игр и TikTok"
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-purple-500" />,
      text: "Вы беспокоитесь, где он находится и с кем общается"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Знакомая ситуация?
          </h2>
          <p className="text-lg text-muted-foreground">
            Современные родители сталкиваются с этими проблемами каждый день.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 border border-dashed border-gray-200"
            >
              <div className="mb-4 p-4 bg-white rounded-full shadow-sm">
                {item.icon}
              </div>
              <p className="font-medium text-foreground/80 leading-snug">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
