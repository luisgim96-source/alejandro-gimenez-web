import { motion } from 'framer-motion';
import { MapPin, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-[#0d0d0f] border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            SOBRE MÍ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Detrás del diseño.
          </h2>
          
          <div className="space-y-4 text-gray-300 leading-relaxed text-base">
            <p>
              Soy Alejandro, diseñador web y estratega digital de Posadas, Misiones.
            </p>
            <p className="text-gray-400">
              Combino diseño, comunicación y marketing para ayudar a profesionales y negocios a construir una presencia digital que transmita confianza y genere oportunidades.
            </p>
            <p className="text-gray-400">
              Me interesa entender primero el negocio y después diseñar la solución. Porque una web o una cuenta de Instagram pueden verse muy bien, pero tienen que cumplir una función.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-gray-400 font-mono">
            <MapPin size={16} className="text-blue-500" />
            <span>Posadas, Misiones, Argentina</span>
          </div>
        </motion.div>

        {/* Placeholder de Foto Profesional */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#141416] border border-white/10 rounded-2xl h-[420px] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-blue-600/10 border border-blue-500/20 rounded-full flex items-center justify-center text-blue-400 font-bold text-2xl mb-4">
              AG
            </div>
            <h3 className="font-bold text-lg text-white">Alejandro Giménez</h3>
            <p className="text-gray-400 text-xs mt-1 font-mono uppercase tracking-wider">Diseño Web & Estrategia Digital</p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full">
              <CheckCircle size={14} /> Enfoque comercial y humano
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}