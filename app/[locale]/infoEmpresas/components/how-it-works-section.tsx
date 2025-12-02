"use client"
import { MessageCircle, Clock, Handshake, ArrowDown } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Cuéntanos qué necesitas",
    description: "Define tu vacante ideal para que encontremos al talento perfecto.",
    delay: "0ms",
  },
  {
    number: "02",
    icon: Clock,
    title: "Recibe candidatos en menos de 48 hrs",
    description: "Te enviamos perfiles listos para entrevista desde nuestra plataforma.",
    delay: "200ms",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Elige y contrata sin fricciones",
    description: "Tú decides con quién avanzar. Nosotros te acompañamos en todo el proceso.",
    delay: "400ms",
  },
]

export default function HowItWorksSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#0f1b34] via-[#1a2847] to-[#0f1b34] py-20 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-[#FF9900]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Cómo funciona{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">Azkait</span>
          </h2>
          <p className="text-blue-200 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Tres pasos simples para encontrar y contratar el mejor talento tech de LATAM
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Vertical line connector */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6B00] via-[#FF9900] to-[#FF6B00] opacity-30 hidden lg:block"></div>

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => {
              const IconComponent = step.icon
              const isEven = index % 2 === 0

              return (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                  style={{ animationDelay: step.delay }}
                >
                  {/* Step Content */}
                  <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"} text-center lg:text-left`}>
                    <div className="group">
                      {/* Step Number */}
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9900] text-white font-bold text-xl mb-6 shadow-lg group-hover:scale-110 transition-all duration-300`}
                      >
                        {step.number}
                      </div>

                      <h3 className="text-white text-2xl md:text-3xl font-bold mb-4 group-hover:text-[#FF6B00] transition-colors duration-300">
                        {step.title}
                      </h3>

                      <p className="text-blue-200 text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Icon/Visual */}
                  <div className="relative flex-shrink-0">
                    {/* Main circle */}
                    <div className="relative w-24 h-24 lg:w-32 lg:h-32 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center group hover:bg-white/20 hover:border-[#FF6B00]/50 transition-all duration-300">
                      <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                      </div>

                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF9900] opacity-20 animate-pulse"></div>
                    </div>

                    {/* Floating elements */}
                    <div
                      className="absolute -top-2 -right-2 w-4 h-4 bg-[#FF6B00] rounded-full opacity-60 animate-bounce"
                      style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                      className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#FF9900] rounded-full opacity-40 animate-bounce"
                      style={{ animationDelay: "1.5s" }}
                    ></div>
                  </div>

                  {/* Step Visual/Illustration */}
                  <div className="flex-1">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-[#FF6B00]/30 transition-all duration-300 group">
                      {/* Mock interface elements */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-lg flex items-center justify-center">
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div className="h-3 bg-white/20 rounded-full flex-1"></div>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full"></div>
                        <div className="h-2 bg-white/10 rounded-full w-4/5"></div>
                        <div className="h-2 bg-white/10 rounded-full w-3/5"></div>
                      </div>

                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-xl"></div>
                    </div>
                  </div>

                  {/* Arrow connector */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-8 lg:-bottom-12 z-20">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <ArrowDown className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="text-center mt-20">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              Empezar ahora
            </button>
            <button className="border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-full hover:border-white hover:bg-white/10 transition-all duration-300">
              Agendar una llamada
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
