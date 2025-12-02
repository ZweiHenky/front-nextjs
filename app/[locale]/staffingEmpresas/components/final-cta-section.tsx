export default function FinalCtaSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-br from-[#0A0F1C] via-[#1a1b3a] to-[#0A0F1C] relative overflow-hidden">
      {/* Elementos espaciales de fondo */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Planetas y esferas difusas */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-radial from-purple-500/10 to-transparent rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-40 h-40 bg-gradient-radial from-blue-400/8 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-radial from-[#00E4EF]/15 to-transparent rounded-full blur-lg animate-pulse"></div>
        <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-gradient-radial from-[#FF6B00]/10 to-transparent rounded-full blur-xl"></div>

        {/* Órbitas y anillos */}
        <div
          className="absolute top-1/4 right-1/4 w-48 h-48 border border-purple-400/10 rounded-full animate-spin"
          style={{ animationDuration: "20s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/5 w-36 h-36 border border-[#00E4EF]/10 rounded-full animate-spin"
          style={{ animationDuration: "15s", animationDirection: "reverse" }}
        ></div>

        {/* Estrellas pequeñas */}
        <div className="absolute top-16 right-1/3 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-1/3 left-1/6 w-1 h-1 bg-[#00E4EF] rounded-full opacity-80 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/6 w-1 h-1 bg-[#FF6B00] rounded-full opacity-70 animate-pulse"></div>
        <div className="absolute bottom-16 left-1/2 w-1 h-1 bg-white rounded-full opacity-50"></div>
      </div>

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="flex justify-center">
          {/* Caja central con glow */}
          <div className="relative max-w-4xl w-full">
            {/* Glow naranja de fondo */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/20 via-[#FF8800]/15 to-[#FF6B00]/20 rounded-3xl blur-xl scale-105"></div>

            {/* Contenedor principal */}
            <div className="relative bg-gradient-to-br from-[#1a1b3a]/80 to-[#2d1b69]/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 border border-[#FF6B00]/20 shadow-2xl">
              {/* Efectos adicionales de glow interno */}
              <div className="absolute top-0 left-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/50 to-transparent transform -translate-x-1/2"></div>
              <div className="absolute bottom-0 left-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/50 to-transparent transform -translate-x-1/2"></div>

              <div className="text-center space-y-8">
                {/* Título */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  ¿Listo para contratar Talento TI?
                </h2>

                {/* Subtítulo */}
                <p className="text-lg md:text-xl lg:text-2xl text-white/85 leading-relaxed max-w-3xl mx-auto">
                  Nuestro equipo te ayuda a encontrar el talento TI ideal en menos de 72 horas.
                </p>

                {/* Botón CTA */}
                <div className="pt-4">
                  <a
                    href="https://reuniones.clientify.com/#/MariaJose-AzkaIT-30min/AzkaIT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF8800] rounded-2xl shadow-lg shadow-[#FF6B00]/30 hover:shadow-[#FF6B00]/50 hover:scale-105 transition-all duration-300 overflow-hidden"
                  >
                    {/* Efecto de glow en hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF8800] to-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Efecto de brillo que se mueve */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

                    <span className="relative z-10">Agenda una llamada</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Efectos adicionales de partículas */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 w-2 h-2 bg-[#FF6B00] rounded-full opacity-30 animate-ping"></div>
        <div
          className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-[#00E4EF] rounded-full opacity-50 animate-ping"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-2/3 left-1/4 w-1 h-1 bg-white rounded-full opacity-40 animate-ping"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* SVG para líneas cósmicas de fondo */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 600">
          <defs>
            <radialGradient id="cosmicRadial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#00E4EF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="600" cy="300" r="200" fill="url(#cosmicRadial)" />
          <path
            d="M200,150 Q400,100 600,200 Q800,300 1000,250"
            stroke="#FF6B00"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4,8"
            opacity="0.3"
          />
          <path
            d="M100,450 Q300,400 500,450 Q700,500 900,450"
            stroke="#00E4EF"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4,8"
            opacity="0.3"
          />
        </svg>
      </div>
    </section>
  )
}
