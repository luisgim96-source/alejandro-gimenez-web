export default function Hero() {
  const whatsappUrl = "https://wa.me/543764000000?text=Hola%20Alejandro,%20quiero%20mejorar%20mi%20presencia%20digital.";

  return (
    <section id="hero" className="min-h-[90vh] flex items-center justify-center bg-[#0a0a0a] text-white relative overflow-hidden pt-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        
        {/* Columna de Texto */}
        <div>
          <span className="inline-flex items-center gap-2 bg-blue-950/50 text-blue-300 text-xs font-medium px-4 py-1.5 rounded-full mb-8 border border-blue-900">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            DISEÑO WEB · CONTENIDO · ESTRATEGIA DIGITAL
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Tu presencia digital debería trabajar a favor de tu negocio.
          </h1>
          <p className="text-gray-400 text-lg mb-10 max-w-xl leading-relaxed">
            Diseño sitios web y estrategias de contenido para profesionales y negocios que quieren verse más profesionales, generar confianza y convertir su presencia digital en oportunidades.
          </p>

          <div className="flex items-center gap-4">
            {/* BOTÓN AZUL CON EFECTO DE BRILLO PREMIUM */}
<a 
  href={whatsappUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="group relative inline-flex items-center gap-3 bg-blue-600 text-white font-medium px-8 py-4 rounded-full transition-all shadow-xl shadow-blue-600/25 text-lg overflow-hidden hover:bg-blue-500 active:scale-95"
>
  {/* El elemento del reflejo corregido */}
  <span className="absolute inset-0 overflow-hidden rounded-full">
    <span className="absolute top-0 -left-[100%] h-full w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] group-hover:animate-[shine_0.8s_ease-in-out]" />
  </span>

  {/* Texto del Botón */}
  <span className="relative">Quiero mejorar mi presencia digital</span>
  <span className="relative transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
</a>

            <a 
              href="#proyectos"
              className="bg-gray-800/50 hover:bg-gray-700 text-white font-medium px-8 py-4 rounded-full transition-all text-lg border border-gray-700"
            >
              Ver proyectos
            </a>
          </div>
        </div>

        {/* Columna del Mockup (la mantuve igual) */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-blue-600/5 rounded-3xl blur-3xl group-hover:bg-blue-600/10 transition-all duration-500" />
          <div className="relative bg-gray-950 border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden aspect-[4/3]">
            <div className="flex items-center gap-1.5 px-4 py-2 border-b border-white/10 bg-gray-900/50">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-auto text-[10px] text-gray-600 font-mono">alejandrogimenez.dev</span>
            </div>
            <div className="p-6 flex flex-col items-center justify-center h-[calc(100%-40px)]">
              <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-inner shadow-blue-950/50">
                <span className="text-2xl font-bold text-blue-400">AG</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Soluciones Digitales Premium</h3>
              <p className="text-xs text-gray-500 mb-6">Estrategia, Diseño y Conversión</p>
              <div className="w-full bg-gray-900 rounded-full p-1 border border-white/5 flex items-center text-xs">
                <div className="w-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-center">Estado del sistema: Optimizado</div>
                <div className="w-1/2 text-center text-blue-400 font-medium">Activo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}