"use client"
import { Clock, Database, Briefcase, TrendingUp } from "lucide-react"

const kpis = [
  {
    icon: Clock,
    number: "72",
    prefix: "<",
    unit: "horas",
    title: "Terna en <72 horas",
    description: "Tiempo promedio para entregar una terna de candidatos",
    color: "from-[#FF6B00] to-[#FF9900]",
    bgColor: "from-[#020d23] to-[#020d23]",
  },
  {
    icon: Database,
    number: "36,300",
    prefix: "+",
    unit: "perfiles tech",
    title: "+36,300 perfiles tech",
    description: "Base de datos activa y validada en LATAM",
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-[#020d23] to-[#020d23]",
  },
  {
    icon: Briefcase,
    number: "997",
    prefix: "+",
    unit: "vacantes",
    title: "+997 vacantes publicadas",
    description: "Oportunidades reales, actualizadas cada semana",
    color: "from-emerald-500 to-green-500",
    bgColor: "from-[#020d23] to-[#020d23]",
  },
  {
    icon: TrendingUp,
    number: "37,931",
    prefix: "+",
    unit: "candidatos",
    title: "+37,931 candidatos en procesos",
    description: "Talento tech actualmente en movimiento dentro de la plataforma",
    color: "from-purple-500 to-indigo-500",
    bgColor: "from-[#020d23] to-[#020d23]",
  },
]

export default function KPIsSection() {
  return (
    <section className="relative bg-slate-50 py-20 px-4 md:px-10 overflow-hidden">
      {/* Space-themed background elements */}
      <div className="absolute inset-0">
        {/* Constellation dots */}
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-slate-300 rounded-full opacity-40"></div>
        <div className="absolute top-32 right-1/3 w-1.5 h-1.5 bg-slate-400 rounded-full opacity-30"></div>
        <div className="absolute bottom-40 left-1/6 w-1 h-1 bg-slate-300 rounded-full opacity-50"></div>
        <div className="absolute bottom-24 right-1/4 w-2 h-2 bg-slate-300 rounded-full opacity-35"></div>
        <div className="absolute top-1/2 left-1/5 w-1.5 h-1.5 bg-slate-400 rounded-full opacity-40"></div>
        <div className="absolute top-1/3 right-1/5 w-1 h-1 bg-slate-300 rounded-full opacity-45"></div>

        {/* Connecting lines between dots */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="20%" x2="33%" y2="32%" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="16%" y1="60%" x2="25%" y2="20%" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="75%" y1="80%" x2="80%" y2="33%" stroke="#64748b" strokeWidth="1" strokeDasharray="2,2" />
        </svg>
      </div>

      {/* Central space station/satellite */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="relative opacity-5">
          <svg width="200" height="200" viewBox="0 0 200 200" className="text-slate-400">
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
          <h2 className="text-slate-800 text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Números que validan{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
              nuestra escala
            </span>
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            El impacto real de Azkait en el ecosistema de reclutamiento tech de LATAM
          </p>
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {kpis.map((kpi, index) => {
            const IconComponent = kpi.icon
            return (
              <div
                key={index}
                className={`group relative bg-[#020d23] rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                {/* Subtle space-themed decoration */}
                <div className="absolute top-3 right-3 opacity-20">
                  <div className="w-8 h-8 relative">
                    <div className="absolute top-0 right-0 w-1 h-1 bg-white rounded-full"></div>
                    <div className="absolute top-2 right-2 w-0.5 h-0.5 bg-white rounded-full"></div>
                    <div className="absolute top-1 right-4 w-0.5 h-0.5 bg-white rounded-full"></div>
                  </div>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Metric */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-slate-300 text-lg font-bold">{kpi.prefix}</span>
                      <span
                        className={`text-2xl lg:text-3xl font-bold bg-gradient-to-r ${kpi.color} bg-clip-text text-transparent`}
                      >
                        {kpi.number}
                      </span>
                    </div>
                    <span className="text-slate-400 text-sm font-medium">{kpi.unit}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-base font-bold mb-2 leading-tight">{kpi.title}</h3>

                  {/* Description */}
                  <p className="text-slate-300 text-xs leading-relaxed">{kpi.description}</p>
                </div>

                {/* Hover glow effect */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${kpi.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                ></div>
              </div>
            )
          })}
        </div>

        {/* Bottom space-themed element */}
        {/* <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-slate-200 shadow-sm">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <div
                className="w-1 h-1 bg-emerald-300 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  )
}
