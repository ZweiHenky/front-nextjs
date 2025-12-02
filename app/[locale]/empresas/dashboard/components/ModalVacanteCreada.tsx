"use client";

import { useState } from "react";
import { CheckCircle, Sparkles, Search, Mail, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AzkaitModal() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return <></>;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      {/* Background with blur effect */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-sm opacity-30"
        style={{}}
      />
      <div className="absolute inset-0 bg-slate-900/80" />

      {/* Modal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-slate-800 border-slate-700 shadow-2xl">
          <CardContent className="p-8 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsOpen(false);
                window.location.reload();
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">
                ¡Buenas noticias!
              </h2>
              <p className="text-xl text-slate-200 mb-4">
                Tu oferta está en proceso de aprobación
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Cuando se apruebe, podras a atraer talento Elite con una de
                estas opciones para llenar tu pipeline:
              </p>
            </div>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {/* AI Match Option */}
              <div className="group flex items-start space-x-4 p-4 rounded-xl bg-slate-700/50 border border-slate-600 hover:border-orange-500/50 hover:bg-slate-700 transition-all duration-200">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-orange-500/30 transition-colors">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    Haz Match con AI
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Nuestro algoritmo te conecta automáticamente con candidatos
                    que encajan perfectamente con tu oferta.
                  </p>
                </div>
                <div className="text-slate-500 group-hover:text-orange-400 mt-2 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Manual Search Option */}
              <div className="group flex items-start space-x-4 p-4 rounded-xl bg-slate-700/50 border border-slate-600 hover:border-orange-500/50 hover:bg-slate-700  transition-all duration-200">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-blue-500/30 transition-colors">
                  <Search className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    Busca candidatos manualmente
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Explora nuestra base de talentos con filtros por
                    habilidades, experiencia y disponibilidad para encontrar
                    candidatos ideales.
                  </p>
                </div>
                <div className="text-slate-500 group-hover:text-orange-400 mt-2 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Receive Applications Option - Highlighted */}
              <div className="group flex items-start space-x-4 p-4 rounded-xl bg-orange-500/10 border-2 border-orange-500/50 hover:border-orange-500 hover:bg-orange-500/20  transition-all duration-200">
                <div className="w-10 h-10 bg-orange-500/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-orange-500/40 transition-colors">
                  <Mail className="w-5 h-5 text-orange-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-200 mb-2 group-hover:text-orange-100 transition-colors">
                    Recibe postulantes
                  </h3>
                  <p className="text-sm text-orange-300/80 leading-relaxed group-hover:text-orange-200/90 transition-colors">
                    Comparte tu oferta en redes sociales para recibir
                    aplicaciones directas de candidatos interesados en tu
                    oferta.
                  </p>
                </div>
                <div className="text-orange-400 group-hover:text-orange-300 mt-2 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Footer Link */}
            <div className="text-center"></div>

            {/* Azkait Branding */}
            <div className="absolute bottom-4 left-8">
              <div className="flex items-center space-x-2 text-slate-500">
                <span className="text-sm font-bold"></span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
