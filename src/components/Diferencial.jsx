import { motion } from 'framer-motion';
import { Compass, Palette, TrendingUp } from 'lucide-react';

export default function Diferencial() {
  const points = [
    {
      icon: <Compass className="text-blue-500" size={24} />,
      title: "ESTRATEGIA",
      desc: "Antes de diseñar, buscamos entender qué necesitás conseguir."
    },
    {
      icon: <Palette className="text-blue-500" size={24} />,
      title: "DISEÑO",
      desc: "Cada elemento tiene una intención: comunicar, ordenar y generar confianza."
    },
    {
      icon: <TrendingUp className="text-blue-500" size={24} />,
      title: "VISIÓN DE NEGOCIO",
      desc: "No pienso solamente en cómo se ve tu marca, sino en cómo puede ayudarte comercialmente."
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            POR QUÉ ELEGIRME
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            No diseño por diseñar.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {points.map((p, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#121214] border border-white/10 hover:border-blue-500/50 p-8 rounded-2xl transition-all duration-300 text-center flex flex-col items-center group"
            >
              <div className="p-3.5 bg-blue-600/10 border border-blue-500/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-wide">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}