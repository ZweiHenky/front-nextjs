import { DocumentTextIcon } from '@heroicons/react/24/outline'
import React from 'react'

interface ResumenProfesionalProps {

    curriculum?: {
        summary?: string;
    };

}

const ResumenProfesional = ({curriculum}: ResumenProfesionalProps) => {
  return (
    <div className="flex flex-col gap-8 p-6 rounded-lg w-full md:w-[60%] bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-600/60 shadow-2xl transform hover:shadow-amber-950 hover:shadow-sm hover:scale-101 transition-transform duration-300">
        <h2 className="text-3xl md:text-4xl text-orange-300 flex items-center gap-3">
            <DocumentTextIcon className="h-7 w-7 text-orange-400" />
            Resumen Profesional
        </h2>

        <div>
            <p className="text-white text-lg md:text-xl tracking-wide leading-relaxed">
            {curriculum?.summary ||
                "No hay resumen profesional disponible."}
            </p>
        </div>
    </div>
  )
}

export default ResumenProfesional
