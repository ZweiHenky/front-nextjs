"use client"
import { Rocket, Calendar } from "lucide-react"

export default function FinalCTASection() {
  return (
    <section className="relative bg-[#020d23] py-24 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-80 bg-gradient-radial from-[#FF6B00]/30 via-[#FF9900]/20 to-transparent blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-60 bg-gradient-radial from-[#FF6B00]/40 via-[#FF9900]/25 to-transparent blur-2xl"></div>
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-400/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/6 rounded-full blur-3xl"></div>
      </div>

      {/* Outer glow container */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="relative bg-gradient-to-br from-[#0a1628] via-[#020d23] to-[#0f1419] rounded-3xl border border-[#FF6B00]/20 shadow-2xl overflow-hidden">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/20 via-cyan-400/10 to-[#FF6B00]/20 rounded-3xl blur-sm"></div>
          <div className="absolute inset-[1px] bg-gradient-to-br from-[#0a1628] via-[#020d23] to-[#0f1419] rounded-3xl"></div>

          {/* Content */}
          <div className="relative z-10 text-center py-12 px-8 md:px-12">
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-8 left-1/4 w-2 h-2 bg-[#FF6B00]/40 rounded-full animate-pulse"></div>
              <div
                className="absolute top-1/3 right-1/4 w-1 h-1 bg-cyan-400/50 rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-white/30 rounded-full animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute bottom-8 right-1/3 w-1 h-1 bg-[#FF6B00]/30 rounded-full animate-pulse"
                style={{ animationDelay: "3s" }}
              ></div>
            </div>


            {/* Main Headline */}
            <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-6 leading-tight tracking-wide">
              ¿Listo para encontrar tu próximo{" "}
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
                developer estrella
              </span>
              ?
            </h2>

            {/* Subtitle */}
            <p className="text-slate-300 text-base md:text-lg mb-8 max-w-4xl mx-auto leading-relaxed font-medium">
              Únete a las empresas que ya están escalando con Azkait y descubre el futuro del reclutamiento tech.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              {/* Primary Button */}
              <button className="group relative bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white font-bold text-lg px-10 py-5 rounded-full shadow-2xl hover:shadow-[#FF6B00]/25 transition-all duration-300 hover:scale-105 overflow-hidden">
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00] to-[#FF9900] rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                <div className="relative flex items-center gap-3">
                  <Rocket className="w-6 h-6" />
                  <span>Solicita Talento Hoy</span>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </button>

              {/* Secondary Button */}
              <button className="group relative bg-[#0a1628] border-2 border-cyan-400/50 text-cyan-400 font-bold text-lg px-10 py-5 rounded-full hover:bg-cyan-400/10 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-105 overflow-hidden">
                {/* Subtle glow */}
                <div className="absolute inset-0 bg-cyan-400/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                <div className="relative flex items-center gap-3">
                  <Calendar className="w-6 h-6" />
                  <span>Agendar Demo</span>
                </div>

                {/* Border animation */}
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20 group-hover:border-cyan-400/40 transition-colors duration-300"></div>
              </button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-400 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span>Sin compromiso inicial</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                  <span>Garantía de satisfacción</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 bg-[#FF6B00] rounded-full animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                  <span>Resultados en 72 horas</span>
                </div>
              </div>
            </div>

            {/* Decorative tech elements */}
            <div className="absolute top-4 left-4 opacity-10">
              <svg width="40" height="40" viewBox="0 0 40 40" className="text-white">
                <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="20" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="20" cy="20" r="3" fill="currentColor" />
              </svg>
            </div>

            <div className="absolute top-4 right-4 opacity-10">
              <svg width="40" height="40" viewBox="0 0 40 40" className="text-cyan-400">
                <rect x="15" y="10" width="10" height="3" fill="currentColor" />
                <rect x="15" y="27" width="10" height="3" fill="currentColor" />
                <rect x="10" y="15" width="3" height="10" fill="currentColor" />
                <rect x="27" y="15" width="3" height="10" fill="currentColor" />
                <circle cx="20" cy="20" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-10">
              <svg width="60" height="20" viewBox="0 0 60 20" className="text-[#FF6B00]">
                <line x1="0" y1="10" x2="15" y2="10" stroke="currentColor" strokeWidth="1" />
                <circle cx="20" cy="10" r="3" fill="currentColor" />
                <line x1="25" y1="10" x2="35" y2="10" stroke="currentColor" strokeWidth="1" />
                <circle cx="40" cy="10" r="3" fill="currentColor" />
                <line x1="45" y1="10" x2="60" y2="10" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  )
}
