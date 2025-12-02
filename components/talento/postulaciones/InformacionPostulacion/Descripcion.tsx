import { Building } from 'lucide-react'
import React from 'react'

interface DescripcionProps {
    description?: string;
}

const Descripcion = ({description}:DescripcionProps) => {
  return (
    <div className=" p-6 rounded-lg border border-slate-700 space-y-4">
        <div className="flex items-center gap-2">
            <Building className="text-orange-400 w-5 h-5" />
            <h2 className="text-xl font-semibold">Sobre la empresa</h2>
        </div>
        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap break-all">
          {description}
        </p>
    </div>
  )
}

export default Descripcion
