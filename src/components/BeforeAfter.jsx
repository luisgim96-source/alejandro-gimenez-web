import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

export default function BeforeAfter() {
  const whatsappUrl = "https://wa.me/543764000000?text=Hola%20Alejandro,%20quiero%20una%20propuesta%20para%20mi%20negocio.";

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            TRANSFORMACIÓN DIGITAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Del aspecto que tenés hoy al que tu negocio merece.
          </h2>
          <p className="text-gray-400 text-lg">
            No se trata solamente de que se vea bonito. Se trata de comunicar mejor quién sos, qué ofrecés y por qué alguien debería confiar en vos.
          </p>
        </motion.div>

        {/* Comparativa Visual */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* ANTES */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#121214] border border-red-500/20 rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 bg-red-500/10 text-red-400 text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1.5 border border-red-500/20">
              <XCircle size={14} /> Aspecto Actual
            </div>
            <h3 className="text-xl font-bold mb-6 text-gray-300">Presencia Tradicional</h3>
            
            <div className="space-y-4 mb-8">
              <div className="bg-black/40 border border-white/5 p-4 rounded-xl opacity-60">
                <p className="text-xs text-gray-500 font-mono mb-1">Sitio web / Redes</p>
                <p className="text-sm text-gray-400">Diseño desactualizado, lento y sin jerarquía clara de servicios.</p>
              </div>
              <div className="bg-black/40 border border-white/5 p-4 rounded-xl opacity-60">
                <p className="text-xs text-gray-500 font-mono mb-1">Comunicación</p>
                <p className="text-sm text-gray-400">Publicaciones esporádicas sin una estrategia comercial definida.</p>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">❌ Genera dudas en el cliente potencial</li>
              <li className="flex items-center gap-2">❌ Baja tasa de conversión y consultas</li>
            </ul>
          </motion.div>

          {/* DESPUÉS */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#121214] border border-blue-500/40 rounded-2xl p-8 relative overflow-hidden shadow-xl shadow-blue-600/5"
          >
            <div className="absolute top-4 right-4 bg-blue-500/10 text-blue-400 text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1.5 border border-blue-500/20">
              <CheckCircle2 size={14} /> Nivel Profesional
            </div>
            <h3 className="text-xl font-bold mb-6 text-white">Presencia Estratégica</h3>
            
            <div className="space-y-4 mb-8">
              <div className="bg-blue-600/5 border border-blue-500/20 p-4 rounded-xl">
                <p className="text-xs text-blue-400 font-mono mb-1">Sitio web / Redes</p>
                <p className="text-sm text-gray-200">Moderno, rápido, optimizado para celulares y enfocado en conversión.</p>
              </div>
              <div className="bg-blue-600/5 border border-blue-500/20 p-4 rounded-xl">
                <p className="text-xs text-blue-400 font-mono mb-1">Comunicación</p>
                <p className="text-sm text-gray-200">Estrategia de contenido clara que transmite autoridad y confianza.</p>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2 text-blue-400">✓ Transmite solidez y profesionalismo instantáneo</li>
              <li className="flex items-center gap-2 text-blue-400">✓ Diseñado para generar consultas directas por WhatsApp</li>
            </ul>
          </motion.div>

        </div>

        {/* CTA interno */}
        <div className="text-center">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-4 rounded-full transition-all shadow-lg shadow-blue-600/20"
          >
            <span>Quiero una propuesta para mi negocio</span>
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}