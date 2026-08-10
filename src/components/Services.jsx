import { motion } from 'framer-motion';
import { Layout, Share2, Target, ArrowRight } from 'lucide-react';

export default function Services() {
  const whatsappUrl = "https://wa.me/543764000000?text=Hola%20Alejandro,%20quiero%20consultar%20sobre%20tus%20servicios.";

  const servicesList = [
    {
      icon: <Layout className="text-blue-500" size={28} />,
      title: "DISEÑO WEB",
      desc: "Sitios web modernos, rápidos y estratégicos, diseñados para transmitir confianza y facilitar que tus clientes potenciales sepan qué hacés y cómo contactarte.",
    },
    {
      icon: <Share2 className="text-blue-500" size={28} />,
      title: "GESTIÓN DE REDES",
      desc: "Contenido profesional y estratégico para que Instagram comunique el valor de tu negocio, genere confianza y mantenga activa tu presencia digital.",
    },
    {
      icon: <Target className="text-blue-500" size={28} />,
      title: "PUBLICIDAD DIGITAL",
      desc: "Campañas de Meta Ads orientadas a generar consultas y oportunidades comerciales, acompañadas por una presencia digital preparada para convertir.",
    }
  ];

  return (
    <section id="servicios" className="py-24 px-6 bg-[#0d0d0f]">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase mb-3 block">
            LO QUE OFREZCO
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Soluciones digitales pensadas para tu negocio.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#141416] border border-white/10 hover:border-blue-500/50 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="p-3.5 bg-blue-600/10 rounded-2xl border border-blue-500/20 w-fit mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">{service.desc}</p>
              </div>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-sm group-hover:translate-x-1 transition-all w-fit"
              >
                <span>Ver servicio</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}