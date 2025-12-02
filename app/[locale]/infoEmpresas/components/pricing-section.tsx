"use client"
import { Check, Star, Rocket, Zap } from "lucide-react"

const plans = [
  {
    name: "Starter",
    badge: null,
    description: "Perfecto para comenzar tu búsqueda tech.",
    features: [
      "Publica hasta 1 vacante activa",
      "Matching con IA",
      "Acceso a candidatos validados",
      "Soporte básico",
      "Garantía de reposición",
    ],
    buttonText: "Empezar ahora",
    buttonStyle: "border-2 border-slate-300 text-slate-700 hover:bg-slate-50",
    bgColor: "bg-blue-50",
    gradient: "from-cyan-400/20 via-blue-500/10 to-transparent",
    icon: Star,
  },
  {
    name: "Pro",
    badge: "Más elegido",
    description: "Ideal para equipos en crecimiento que buscan agilidad.",
    features: [
      "Hasta 5 vacantes activas al mismo tiempo",
      "Dashboard en tiempo real",
      "Asesoría personalizada",
      "Priorización de matching",
      "Garantía extendida",
    ],
    buttonText: "Saber más",
    buttonStyle: "bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white hover:shadow-lg",
    bgColor: "bg-orange-50",
    gradient: "from-orange-500/20 via-[#FF6B00]/15 to-transparent",
    icon: Rocket,
    featured: true,
  },
  {
    name: "Growth",
    badge: null,
    description: "Solución enterprise para empresas de alto volumen.",
    features: [
      "Plan a medida para vacantes ilimitadas",
      "Equipos tech completos",
      "Integración con procesos internos",
      "Soporte dedicado y atención prioritaria",
    ],
    buttonText: "Saber más",
    buttonStyle: "border-2 border-purple-300 text-purple-700 hover:bg-purple-50",
    bgColor: "bg-purple-50",
    gradient: "from-purple-400/20 via-indigo-500/10 to-transparent",
    icon: Zap,
  },
]

export default function PricingSection() {
  return (
    <section className="relative bg-[#020d23] py-20 px-4 md:px-10 overflow-hidden">
      {/* Space-themed background elements */}
      <div className="absolute inset-0">
        {/* Constellation dots */}
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-white/20 rounded-full opacity-40"></div>
        <div className="absolute top-32 right-1/3 w-1.5 h-1.5 bg-white/30 rounded-full opacity-30"></div>
        <div className="absolute bottom-40 left-1/6 w-1 h-1 bg-white/20 rounded-full opacity-50"></div>
        <div className="absolute bottom-24 right-1/4 w-2 h-2 bg-white/20 rounded-full opacity-35"></div>
        <div className="absolute top-1/2 left-1/5 w-1.5 h-1.5 bg-white/30 rounded-full opacity-40"></div>
        <div className="absolute top-1/3 right-1/5 w-1 h-1 bg-white/20 rounded-full opacity-45"></div>

        {/* Connecting lines between dots */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="20%" x2="33%" y2="32%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="16%" y1="60%" x2="25%" y2="20%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="75%" y1="80%" x2="80%" y2="33%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,2" />
        </svg>
      </div>

      {/* Central space station/satellite */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="relative opacity-5">
          <svg width="200" height="200" viewBox="0 0 200 200" className="text-white">
            {/* Central hub */}
            <circle cx="100" cy="100" r="20" fill="currentColor" opacity="0.3" />

            {/* Solar panels */}
            <rect x="60" y="95" width="25" height="10" fill="currentColor" opacity="0.2" />
            <rect x="115" y="95" width="25" height="10" fill="currentColor" opacity="0.2" />

            {/* Connecting arms */}
            <line x1="85" y1="100" x2="115" y2="100" stroke="currentColor" strokeWidth="2" opacity="0.3" />

            {/* Orbital rings */}
            <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.1" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.08" />

            {/* Small satellites */}
            <circle cx="160" cy="100" r="3" fill="currentColor" opacity="0.2" />
            <circle cx="40" cy="100" r="3" fill="currentColor" opacity="0.2" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Planes que se adaptan a tu{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
              ritmo de contratación
            </span>
          </h2>
          <p className="text-slate-300 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            Desde 1 vacante hasta equipos completos, elige la opción que mejor se adapta a tu momento
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon
            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                  plan.featured ? "ring-2 ring-[#FF6B00]/30 lg:scale-105" : ""
                }`}
              >
                {/* Glow effect behind card */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B00]/20 via-[#00e4ef]/20 to-[#FF6B00]/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                      {plan.badge}
                    </div>
                  </div>
                )}

                {/* Subtle space-themed decoration */}
                <div className="absolute top-3 right-3 opacity-20">
                  <div className="w-8 h-8 relative">
                    <div className="absolute top-0 right-0 w-1 h-1 bg-slate-400 rounded-full"></div>
                    <div className="absolute top-2 right-2 w-0.5 h-0.5 bg-slate-400 rounded-full"></div>
                    <div className="absolute top-1 right-4 w-0.5 h-0.5 bg-slate-400 rounded-full"></div>
                  </div>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md ${
                        plan.featured
                          ? "bg-gradient-to-br from-[#FF6B00] to-[#FF9900]"
                          : plan.name === "Explorer"
                            ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                            : "bg-gradient-to-br from-purple-500 to-indigo-500"
                      }`}
                    >
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Plan name */}
                  <h3 className="text-slate-800 text-xl lg:text-2xl font-bold mb-3">{plan.name}</h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm lg:text-base mb-6 leading-relaxed">{plan.description}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            plan.featured
                              ? "bg-gradient-to-br from-[#FF6B00] to-[#FF9900]"
                              : plan.name === "Explorer"
                                ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                                : "bg-gradient-to-br from-purple-500 to-indigo-500"
                          }`}
                        >
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-slate-600 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3 px-6 rounded-full font-semibold text-sm transition-all duration-300 ${plan.buttonStyle}`}
                  >
                    {plan.buttonText}
                  </button>

                  {/* Placeholder for person image */}
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 font-medium">Espacio para testimonial</div>
                        <div className="text-xs text-slate-400">Cliente satisfecho</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover glow effect - remove the old gradient and replace with: */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6B00]/5 via-[#00e4ef]/5 to-[#FF6B00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-300 text-lg mb-6">¿Necesitas algo más específico para tu empresa?</p>
          <button className="border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-all duration-300">
            Hablar con un especialista
          </button>
        </div>

        {/* Bottom space-themed element */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 shadow-sm">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <div
                className="w-1 h-1 bg-emerald-300 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>
            <span className="text-white text-sm font-medium">Planes flexibles y escalables</span>
          </div>
        </div>
      </div>
    </section>
  )
}
