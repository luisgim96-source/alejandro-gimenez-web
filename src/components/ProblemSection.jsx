import { motion } from 'framer-motion';
import { AlertCircle, EyeOff, ShieldAlert } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      number: "01",
      icon: <AlertCircle className="text-blue-500" size={24} />,
      title: "Tu web no refleja tu valor",
      desc: "Una web desactualizada puede hacer que un negocio profesional parezca menos confiable de lo que realmente es."
    },
    {
      number: "02",
      icon: <EyeOff className="text-blue-500" size={24} />,
      title: "Tu Instagram no comunica todo lo que hacés",
      desc: "Una presencia activa no siempre significa una presencia estratégica."
    },
    {
      number: "03",
      icon: <ShieldAlert className="text-blue-500" size={24} />,
      title: "Tu publicidad necesita respaldo",
      desc: "Si alguien llega desde un anuncio, tu perfil y tu web tienen que estar preparados para recibirlo."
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
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Tu presencia digital es parte de la primera impresión.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Antes de escribirte, muchas personas buscan tu negocio en Google o Instagram. En esos primeros segundos deciden si tu marca transmite confianza, profesionalismo y claridad.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#121214] border border-white/10 hover:border-blue-500/50 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono text-gray-500 group-hover:text-blue-400 transition-colors">
                    {item.number}
                  </span>
                  <div className="p-2.5 bg-blue-600/10 rounded-xl border border-blue-500/20">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}