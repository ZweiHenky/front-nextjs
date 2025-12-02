import { Clock, MessageCircle, DollarSign, Handshake } from "lucide-react";

export default function LatamAdvantagesSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Título centrado */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            ¿Por qué elegir talento LATAM?
          </h2>
        </div>

        {/* Layout asimétrico modular */}
        <div className="relative max-w-7xl mx-auto">
          {/* Elementos decorativos de fondo */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-[#00E4EF]/10 to-[#00E4EF]/5 rounded-full blur-xl"></div>
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-[#FF6B00]/10 to-[#FF8800]/5 rounded-full blur-xl"></div>
            <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-purple-200/20 to-blue-200/10 rounded-full blur-lg"></div>
          </div>

          {/* Grid asimétrico */}
          <div className="relative grid gap-8 md:gap-12">
            {/* Primera fila - 2 elementos */}
            <div className="grid gap-8 md:grid-cols-2 md:gap-16">
              {/* Zona horaria - Tarjeta grande */}
              <div className="group relative">
                <div className="bg-[#0B0B1E] rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-110">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#00E4EF]/20 to-[#00E4EF]/10 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                        <Clock className="w-10 h-10 text-[#00E4EF]" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#00E4EF] rounded-full opacity-80"></div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        Zona horaria alineada
                      </h3>
                      <p className="text-gray-200 leading-relaxed">
                        Colaboración en tiempo real gracias a horarios
                        compatibles con América y Europa.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inglés conversacional - Tarjeta mediana elevada */}
              <div className="group relative">
                <div className="bg-[#0B0B1E] rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-110">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative">
                      <div className="w-18 h-18 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center group-hover:-rotate-6 transition-transform duration-300">
                        <MessageCircle className="w-9 h-9 text-blue-600" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        Inglés conversacional
                      </h3>
                      <p className="text-gray-200 leading-relaxed">
                        Profesionales con dominio técnico y fluido del idioma,
                        preparados para equipos globales.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Segunda fila - 2 elementos con posicionamiento inverso */}
            <div className="grid gap-8 md:grid-cols-2 md:gap-16">
              {/* Costo competitivo - Tarjeta mediana */}
              {/* md:-mt-8 md:order-2 */}
              <div className="group relative">
                <div className="bg-[#0B0B1E] rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-110">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative">
                      <div className="w-18 h-18 bg-gradient-to-br from-[#FF6B00]/20 to-[#FF8800]/10 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                        <DollarSign className="w-9 h-9 text-[#FF6B00]" />
                      </div>
                      <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#FF8800] rounded-full opacity-60"></div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        Costo competitivo
                      </h3>
                      <p className="text-gray-200 leading-relaxed">
                        Talento de alto nivel sin los costos inflados del
                        mercado estadounidense o europeo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compromiso real - Tarjeta grande */}
              <div className="group relative">
                <div className="bg-[#0B0B1E] rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-110">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-50 rounded-2xl flex items-center justify-center group-hover:-rotate-3 transition-transform duration-300">
                        <Handshake className="w-10 h-10 text-purple-600" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-purple-400 rounded-full opacity-70"></div>
                      <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-pink-400 rounded-full opacity-50"></div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        Compromiso real
                      </h3>
                      <p className="text-gray-200 leading-relaxed">
                        Especialistas que valoran estabilidad, cultura de equipo
                        y entregan resultados sostenibles.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Líneas conectoras decorativas */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block">
            <svg className="w-full h-full opacity-20" viewBox="0 0 800 600">
              <path
                d="M200,150 Q400,100 600,200"
                stroke="url(#gradient1)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
              />
              <path
                d="M150,400 Q400,350 650,450"
                stroke="url(#gradient2)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
              />
              <defs>
                <linearGradient
                  id="gradient1"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#00E4EF" />
                  <stop offset="100%" stopColor="#FF6B00" />
                </linearGradient>
                <linearGradient
                  id="gradient2"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#FF8800" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
