import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "¿Trabajás solamente con negocios de Posadas?",
      a: "Trabajo principalmente con negocios y profesionales de Posadas y Misiones, pero también puedo trabajar de forma remota."
    },
    {
      q: "¿Cuánto cuesta una página web?",
      a: "Cada proyecto se cotiza según sus necesidades y alcance. Podemos analizar tu caso y preparar una propuesta."
    },
    {
      q: "¿También gestionás redes sociales?",
      a: "Sí. Trabajo con planes mensuales de estrategia, diseño y gestión de contenido."
    },
    {
      q: "¿Trabajás con Meta Ads?",
      a: "Sí, puedo gestionar campañas de publicidad digital como servicio independiente o complementario a la gestión de contenido."
    },
    {
      q: "¿Cómo comenzamos?",
      a: "Coordinamos una breve conversación para conocer tu negocio y definir qué solución tiene más sentido."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 bg-[#0d0d0f] border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            DUDAS COMUNES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Preguntas frecuentes
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-[#141416] border border-white/10 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-lg hover:text-blue-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-blue-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}