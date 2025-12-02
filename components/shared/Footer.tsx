"use client";
import { Facebook, Linkedin, Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#020d23] border-t border-white/10 py-16 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-80 h-80 bg-[#FF6B00]/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-cyan-400/2 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle constellation pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-32 right-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
        <div className="absolute bottom-40 left-1/5 w-1 h-1 bg-orange-400 rounded-full"></div>
        <div className="absolute bottom-24 right-1/4 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
        <div className="absolute top-1/3 right-1/5 w-1 h-1 bg-cyan-400 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Logo and Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <img
                src="/azka-logo.png"
                alt="Logo Azkait"
                className="w-24 h-24 object-contain mr-3"
              />
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-15">
              Conectamos el mejor talento tech de LATAM con empresas que buscan
              escalar sus equipos de desarrollo.
            </p>
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/azkait/"
                className="w-10 h-10 bg-white/10 hover:bg-[#FF6B00] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/company/azka-it-consulting"
                className="w-10 h-10 bg-white/10 hover:bg-[#FF6B00] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://www.instagram.com/azka_it/"
                className="w-10 h-10 bg-white/10 hover:bg-[#FF6B00] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          {/* <div className="lg:col-span-1">
            <h3 className="text-white font-bold text-lg mb-6">Navegación</h3>
            <ul className="space-y-4">
              {[
                "Inicio",
                "¿Cómo funciona?",
                "Planes",
                "Testimonios",
                "FAQs",
                "Contacto",
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm hover:translate-x-1 transform transition-transform"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          {/* USA Location */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#FF6B00]" />
              USA
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  3006 Fry Rd #200
                  <br />
                  Katy, TX 77449
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400" />
                <a
                  href="tel:+13463224903"
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  (346) 322 4903
                </a>
              </div>
            </div>
          </div>

          {/* Mexico Location */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#FF6B00]" />
              México
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Lago Zurich 219 – Piso 12
                  <br />
                  Granada, Miguel Hidalgo
                  <br />
                  11529 – CDMX
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400" />
                <a
                  href="tel:+525541240052"
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  55 4124 0052
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className="text-slate-400 text-sm">
              © 2024 Azkait. Todos los derechos reservados.
            </div>

            {/* Privacy Policy */}
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-300 text-sm underline underline-offset-4"
              >
                Aviso de privacidad
              </a>
            </div>

            {/* Status Indicator */}
            {/* <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-slate-400 text-sm">Plataforma activa</span>
            </div> */}
          </div>
        </div>

        {/* Decorative tech elements */}
        <div className="absolute bottom-4 left-4 opacity-5">
          <svg
            width="60"
            height="20"
            viewBox="0 0 60 20"
            className="text-white"
          >
            <line
              x1="0"
              y1="10"
              x2="15"
              y2="10"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="20" cy="10" r="3" fill="currentColor" />
            <line
              x1="25"
              y1="10"
              x2="35"
              y2="10"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="40" cy="10" r="3" fill="currentColor" />
            <line
              x1="45"
              y1="10"
              x2="60"
              y2="10"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="absolute bottom-4 right-4 opacity-5">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            className="text-cyan-400"
          >
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="20"
              cy="20"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="20" cy="20" r="3" fill="currentColor" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
