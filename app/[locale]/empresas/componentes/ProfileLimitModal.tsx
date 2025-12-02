"use client"

import { X } from "lucide-react"
import { useState } from "react"

interface ProfileProps {
  setLimitViews: (limitViews: boolean) => void;
}

export function ProfileLimitModal({ setLimitViews }: ProfileProps) {
  const [isOpen, setIsOpen] = useState(true)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-linear-to-br from-slate-800 to-slate-900 p-8 shadow-2xl border border-slate-700/50">
        {/* Close Button */}
        <button
          onClick={() =>{
             setIsOpen(false)
             setLimitViews(false)
          }}
          className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Warning Icon */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl"></div>
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-red-500 to-orange-600 shadow-lg">
              <svg
                className="h-10 w-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-center text-2xl font-bold text-white">¡UPS, ya no puedes ver más perfiles!</h2>

        {/* Subtitle */}
        <p className="mb-2 text-center text-base font-medium text-slate-300">
          Tu plan incluye 5 visualizaciones detalladas.
        </p>

        {/* Description */}
        <p className="mb-6 text-center text-sm text-slate-400 leading-relaxed">
          Si necesitas revisar más perfiles o apoyo para encontrar el candidato correcto, estamos aquí para ayudarte.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => window.open("https://reuniones.clientify.com/#/MariaJose-AzkaIT-30min/AzkaIT", "_blank")} 
          className="group w-full rounded-xl bg-linear-to-br from-slate-700 to-slate-800 p-4 transition-all hover:from-slate-600 hover:to-slate-700 border border-slate-600/50 hover:border-orange-500/50">
            
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-orange-500 to-orange-600 shadow-lg">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Agenda una llamada</p>
                <p className="text-xs text-slate-400">Nuestro equipo se encargará de asesorarte.</p>
              </div>
            </div>
            <svg
              className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  )
}
