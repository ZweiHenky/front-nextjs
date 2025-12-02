"use client";

import { X, AlertCircle, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface AzkaitModalNoViewsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AzkaitModalNoViews({
  isOpen,
  onClose,
}: AzkaitModalNoViewsProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="absolute inset-0 bg-slate-900/80" />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-slate-800 border-slate-700 shadow-2xl">
          <CardContent className="p-8 relative">
            <button
              onClick={() => {
                onClose();
                //router.push("/empresas/mis-vacantes")
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">
                ¡No puedes ver más candidatos!
              </h2>
              <p className="text-xl text-slate-200 mb-4">
                Has excedido tu número máximo de visualizaciones
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Para ver más perfiles, contacta a nuestro equipo de soporte.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div
                onClick={() =>
                  window.open(
                    "https://reuniones.clientify.com/#/MariaJose-AzkaIT-30min/AzkaIT",
                    "_blank"
                  )
                }
                className="group flex items-start space-x-4 p-4 rounded-xl bg-slate-700/50 border border-slate-600 hover:border-orange-500/50 hover:bg-slate-700 transition-all duration-200"
              >
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mt-1">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    Contáctanos Aquí
                  </h3>
                  <p className="text-sm text-slate-300">
                    Nuestro equipo se encargará de asesorarte.
                  </p>
                </div>
                <div className="text-slate-500 group-hover:text-orange-400 mt-2">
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
