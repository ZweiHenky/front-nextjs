import Image from "next/image"
import { Star } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Sección blanca superior */}
      <div className="bg-white relative">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2 items-center relative">
            {/* Columna izquierda - Contenido */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Tu próximo <span className="text-[#FF6B00]">equipo tech</span>, listo para empezar
                </h1>

                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Selecciona, valida y contrata a tu equipo de developers especializados en LATAM, todo desde un mismo
                  lugar.
                </p>
              </div>

              {/* Botón único */}
              <div>
                <button className="bg-[#FF6B00] hover:bg-[#FF8800] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors duration-200 shadow-lg">
                  Ver cómo funciona
                </button>
              </div>

              {/* Badge de experiencia */}
              <div className="inline-block">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF6B00] text-[#FF6B00]" />
                    ))}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">+10 años</div>
                  <div className="text-gray-600">de experiencia</div>
                </div>
              </div>
            </div>

            {/* Columna derecha - Imagen */}
            <div className="flex justify-center relative">
              <div className="relative">
                {/* Círculo de fondo */}
                <div className="absolute inset-0 w-80 h-80 bg-gray-100 rounded-full -z-10 transform scale-110"></div>

                {/* Imagen de la mujer profesional */}
                <Image
                  src="/staffing/MujerStaffing.png"
                  alt="Mujer profesional entusiasta"
                  width={500}
                  height={600}
                  className="relative z-10 object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Transición curva hacia negro */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1200 100" preserveAspectRatio="none">
            <path d="M0,100 C300,0 900,0 1200,100 L1200,100 L0,100 Z" fill="#0A0F1C" />
          </svg>
        </div>
      </div>
    </section>
  )
}
