import { Calendar, Brain, Rocket, Bot } from "lucide-react"
import Image from "next/image"

export default function HowItWorksSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-br from-[#0A0F1C] via-[#1a1b3a] to-[#2d1b69] relative overflow-hidden">
      {/* Elementos decorativos espaciales de fondo */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Estrellas */}
        <div className="absolute top-20 left-10 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-32 right-20 w-1 h-1 bg-[#00E4EF] rounded-full opacity-80 animate-pulse"></div>
        <div className="absolute bottom-40 left-1/4 w-1 h-1 bg-white rounded-full opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#FF6B00] rounded-full opacity-70 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-1 h-1 bg-white rounded-full opacity-50"></div>

        {/* Órbitas y formas cósmicas */}
        <div className="absolute top-10 right-10 w-32 h-32 border border-purple-500/20 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-[#00E4EF]/20 rounded-full"></div>

        {/* Gradientes de resplandor */}
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-gradient-radial from-[#00E4EF]/10 to-transparent rounded-full blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-gradient-radial from-[#FF6B00]/10 to-transparent rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-start">
          {/* Columna izquierda - Título e imagen */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
              ¿Cómo funciona Azkait Staffing?
            </h2>

            {/* Imagen actualizada */}
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/images/talento-ti-latam.png"
                alt="Talento TI LATAM - Profesionales conectados"
                width={400}
                height={300}
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
          </div>

          {/* Columna derecha - Pasos */}
          <div className="space-y-8 md:space-y-12">
            {/* Paso 1 */}
            <div className="group relative">
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00E4EF] to-[#00E4EF]/70 rounded-2xl flex items-center justify-center shadow-lg shadow-[#00E4EF]/25 group-hover:shadow-[#00E4EF]/40 transition-all duration-300">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#00E4EF]/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-xs font-bold text-[#00E4EF]">1</span>
                  </div>
                  {/* Línea conectora */}
                  <div className="absolute top-20 left-1/2 w-px h-12 bg-gradient-to-b from-[#00E4EF]/50 to-transparent transform -translate-x-1/2"></div>
                </div>
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">Agenda una reunión</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Elige un día y hora para conocer a nuestros expertos en reclutamiento tech.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 2 */}
            <div className="group relative">
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-all duration-300">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-xs font-bold text-purple-400">2</span>
                  </div>
                  {/* Línea conectora */}
                  <div className="absolute top-20 left-1/2 w-px h-12 bg-gradient-to-b from-purple-500/50 to-transparent transform -translate-x-1/2"></div>
                </div>
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">Diseña tu equipo ideal</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Nos reunimos contigo para entender tu stack, cultura y objetivos.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 3 */}
            <div className="group relative">
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300">
                    <Rocket className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-xs font-bold text-blue-400">3</span>
                  </div>
                  {/* Línea conectora */}
                  <div className="absolute top-20 left-1/2 w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent transform -translate-x-1/2"></div>
                </div>
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">Recibe shortlist validado</h3>
                  <p className="text-gray-300 leading-relaxed">
                    En máximo 72 horas te enviamos los perfiles tech validados listos para entrevista.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 4 */}
            <div className="group relative">
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B00] to-[#FF8800] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FF6B00]/25 group-hover:shadow-[#FF6B00]/40 transition-all duration-300">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FF6B00]/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-xs font-bold text-[#FF8800]">4</span>
                  </div>
                </div>
                <div className="space-y-3 pt-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">Integra al nuevo talento</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Nos encargamos de todo: contratación, legal y onboarding. Tú solo lo sumas a tu equipo.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF8800] rounded-xl shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40 hover:scale-105 transition-all duration-300 overflow-hidden">
                <span className="relative z-10">Agenda una llamada</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF8800] to-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SVG para líneas cósmicas adicionales */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="cosmicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E4EF" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d="M100,200 Q300,100 500,200 T900,300"
            stroke="url(#cosmicGradient)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="3,6"
          />
          <path
            d="M200,600 Q400,500 600,600 T1000,500"
            stroke="url(#cosmicGradient)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="3,6"
          />
        </svg>
      </div>
    </section>
  )
}
