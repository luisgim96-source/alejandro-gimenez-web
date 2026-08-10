import { motion } from 'framer-motion';
import { ExternalLink, Layers, Code, Megaphone } from 'lucide-react';

export default function Projects() {
  const projectsList = [
    {
      title: "DECOMANÍA",
      category: "Contenido + Meta Ads",
      desc: "Estrategia y producción de contenido para campaña de Egresaditos.",
      icon: <Megaphone className="text-blue-500" size={24} />,
      tag: "Estrategia & Ads"
    },
    {
      title: "Proyecto Web",
      category: "Diseño y desarrollo web",
      desc: "Sitio web moderno y optimizado preparado para reflejar el valor de tu negocio.",
      icon: <Code className="text-blue-500" size={24} />,
      tag: "Desarrollo Web"
    },
    {
      title: "Experiencia Digital",
      category: "Estrategia y conversión",
      desc: "Plataforma digital orientada a mejorar la presencia de marca y captar oportunidades.",
      icon: <Layers className="text-blue-500" size={24} />,
      tag: "UX / UI"
    }
  ];

  return (
    <section id="proyectos" className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
              CASOS DE TRABAJO
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Algunos proyectos
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md">
            Trabajos y colaboraciones enfocados en estructurar la presencia digital de marcas y negocios.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projectsList.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#121214] border border-white/10 hover:border-blue-500/50 rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-blue-600/10 border border-blue-500/20 rounded-xl">
                    {project.icon}
                  </div>
                  <span className="text-xs bg-white/5 border border-white/10 text-gray-300 px-3 py-1 rounded-full font-mono">
                    {project.tag}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-blue-500 text-xs font-semibold uppercase tracking-wider mb-4">
                  {project.category}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="px-8 py-4 bg-black/30 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                <span>Solución a medida</span>
                <span className="text-blue-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Ver detalle <ExternalLink size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}