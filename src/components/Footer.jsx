import { MessageCircle, Globe, Mail } from 'lucide-react';

export default function Footer() {
  const whatsappUrl = "https://wa.me/543764000000?text=Hola%20Alejandro,%20estoy%20interesado%20en%20mejorar%20mi%20presencia%20digital.";

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 text-white">
      {/* CTA Final */}
      <div className="py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            ¿Tu presencia digital podría estar haciendo más por tu negocio?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Contame qué estás haciendo actualmente y qué te gustaría mejorar. Analizamos tu situación y vemos qué solución tiene más sentido para vos.
          </p>

          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-4 rounded-full transition-all shadow-xl shadow-blue-600/25 text-lg mb-4"
          >
            <MessageCircle size={22} />
            <span>Hablemos por WhatsApp</span>
          </a>
          <p className="text-xs text-gray-500 font-mono">Sin compromiso.</p>
        </div>
      </div>

      {/* Footer Inferior */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <p className="font-bold tracking-tight text-lg mb-1">Alejandro Giménez</p>
          <p className="text-xs text-gray-400">Diseño Web · Contenido · Estrategia Digital</p>
          <p className="text-xs text-gray-500 mt-1 font-mono">Posadas, Misiones, Argentina</p>
        </div>

        <div className="flex items-center gap-6 text-gray-400 text-sm">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 flex items-center gap-1.5 transition-colors">
            <Globe size={16} /> Redes
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 flex items-center gap-1.5 transition-colors">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a href="mailto:contacto@alejandrogimenez.dev" className="hover:text-blue-400 flex items-center gap-1.5 transition-colors">
            <Mail size={16} /> Email
          </a>
        </div>

        <div className="text-xs text-gray-600 font-mono">
          Copyright 2026. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}