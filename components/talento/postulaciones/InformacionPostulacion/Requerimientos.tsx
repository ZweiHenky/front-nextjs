import { ClipboardList } from 'lucide-react'
import React from 'react'

interface RequerimientosProps {
    requirements?: string;
}

const Requerimientos = ({requirements}:RequerimientosProps) => {
  return (
    <div className="bg-gradient-to-br  border border-slate-600 rounded-lg p-6 mb-6">
        <h3 className="text-white font-semibold text-xl mb-3 flex items-center gap-2">
        <ClipboardList className="w-5 h-5 text-orange-400" />
        ¿Qué Buscamos?
        </h3>
        <p className="text-slate-300 whitespace-pre-wrap break-all">
        {requirements?.split(/\. /).map((req, index) => (
            <span key={index}>
              <br />
                {req.trim()}{req.endsWith('.') ? '' : '.'}
              <br />
            </span>
        ))}

        </p>
    </div>
  )
}

export default Requerimientos
