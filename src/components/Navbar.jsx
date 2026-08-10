import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = "https://wa.me/543764000000?text=Hola%20Alejandro,%20vi%20tu%20web%20y%20me%20gustaría%20consultarte.";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-bold text-lg tracking-tight">
          ALEJANDRO GIMÉNEZ
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
          <a href="#proceso" className="hover:text-white transition-colors">Proceso</a>
          <a href="#proyectos" className="hover:text-white transition-colors">Proyectos</a>
          <a href="#sobre-mi" className="hover:text-white transition-colors">Sobre mí</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="hidden md:block">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all shadow-lg shadow-blue-600/20"
          >
            Trabajemos juntos
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 px-6 py-6 flex flex-col gap-4">
          <a href="#servicios" onClick={() => setIsOpen(false)} className="text-gray-300">Servicios</a>
          <a href="#proceso" onClick={() => setIsOpen(false)} className="text-gray-300">Proceso</a>
          <a href="#proyectos" onClick={() => setIsOpen(false)} className="text-gray-300">Proyectos</a>
          <a href="#sobre-mi" onClick={() => setIsOpen(false)} className="text-gray-300">Sobre mí</a>
          <a href="#faq" onClick={() => setIsOpen(false)} className="text-gray-300">FAQ</a>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-center text-white py-3 rounded-full mt-2"
          >
            Trabajemos juntos
          </a>
        </div>
      )}
    </nav>
  );
}