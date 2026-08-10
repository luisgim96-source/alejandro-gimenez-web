import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "ANALIZAMOS",
      desc: "Conocemos tu negocio, objetivos y presencia digital actual."
    },
    {
      num: "02",
      title: "DISEÑAMOS",
      desc: "Construimos una propuesta visual y estratégica adaptada a tu marca."
    },
    {
      num: "03",
      title: "IMPLEMENTAMOS",
      desc: "Desarrollamos el sitio, contenido o estrategia acordada."
    },
    {
      num: "04",
      title: "OPTIMIZAMOS",
      desc: "Medimos resultados y buscamos oportunidades de mejora."
    }
  ];

  return (
    <section id="proceso" className="py-24 px-6 bg-[#0d0d0f] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            PASO A PASO
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Un proceso simple, pensado para que no tengas que complicarte.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#141416] border border-white/10 p-8 rounded-2xl relative flex flex-col justify-between group hover:border-blue-500/50 transition-all duration-300"
            >
              <div>
                <span className="text-3xl font-mono font-bold text-blue-500/40 group-hover:text-blue-500 transition-colors block mb-6">
                  {step.num}
                </span>
                <h3 className="text-xl font-bold mb-3 tracking-wide">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}