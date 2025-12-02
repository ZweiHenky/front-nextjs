"use client"
import { Rocket, Shield, Globe, Bot, Users, Target } from "lucide-react"

const benefits = [
  {
    icon: Rocket,
    title: "Ultra Rápido",
    description: "Perfiles listos en menos de 48 horas. Sin esperas, sin demoras.",
  },
  {
    icon: Shield,
    title: "Talento Verificado",
    description: "Cada desarrollador pasa por rigurosos filtros técnicos y de experiencia.",
  },
  {
    icon: Globe,
    title: "LATAM Coverage",
    description: "Acceso al mejor talento de toda Latinoamérica en una sola plataforma.",
  },
  {
    icon: Bot,
    title: "AI Matching",
    description: "Inteligencia artificial que conecta el talento perfecto con tu proyecto.",
  },
  {
    icon: Users,
    title: "Equipos Dedicados",
    description: "Formamos equipos completos que se integran perfectamente a tu cultura.",
  },
  {
    icon: Target,
    title: "Prueba Antes",
    description: "Período de prueba garantizado para asegurar el fit perfecto.",
  },
]

export default function BenefitsSection() {
  return (
    <section className="relative bg-[#020d23] py-16 px-4 md:px-10 overflow-hidden">
      {/* Subtle glow effects */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-[#FF6B00]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-[#FF9900]/8 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            ¿Por qué contratar talento tech con{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">Azkait</span>?
          </h2>
          <p className="text-neutral-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Una plataforma pensada para acelerar, simplificar y garantizar tu proceso de reclutamiento especializado.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#FF6B00]/30 transition-all duration-300 hover:scale-105"
              >
                {/* Card glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-white text-xl font-bold mb-3 group-hover:text-[#FF6B00] transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">{benefit.description}</p>
                </div>

                {/* Subtle border animation */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF9900] opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Comenzar ahora
          </button>
        </div>
      </div>
    </section>
  )
}
