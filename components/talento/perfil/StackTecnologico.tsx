import { CpuChipIcon } from '@heroicons/react/24/outline'
import React from 'react'

interface StackTecnologicoProps {
    curriculum?: {
        skills?: string[];
    };
}

const StackTecnologico = ({curriculum}:StackTecnologicoProps) => {
  return (
    <div className="flex flex-col  gap-8 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-800/60 shadow-2xl rounded-lg p-6 basis-1/2">
        <h2 className="text-2xl text-white flex items-center gap-3">
            <CpuChipIcon className="h-6 w-6 text-orange-400" />
            Stack Tecnológico
        </h2>

        {curriculum?.skills?.length ? (
            <div className="flex flex-wrap gap-4 mt-4">
            {curriculum.skills.map((skill, i) => (
                <span
                key={i}
                className="bg-orange-400/20 text-orange-100 px-4 py-2 rounded-lg"
                >
                {skill}
                </span>
            ))}
            </div>
        ) : (
            <p className="text-white/10 mt-4">
            No hay habilidades registradas.
            </p>
        )}
    </div>
  )
}

export default StackTecnologico
