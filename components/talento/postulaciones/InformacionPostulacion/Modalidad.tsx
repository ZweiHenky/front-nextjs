import { Monitor } from 'lucide-react'
import React from 'react'

interface ModalidadProps {
    modality?: string;
}

const modality_map: Record<string, string> = {
    "remote": "Remoto",
    "on_site": "Presencial",
    "hybrid": "Híbrido"
}

const Modalidad = ({modality}:ModalidadProps) => {


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-center gap-4">
        <Monitor className="text-green-400 w-5 h-5" />
        <div>
            <p className="text-slate-400 text-sm">Modalidad</p>
            <p>{modality ? modality_map[modality] || modality : 'N/A'}</p>
        </div>
        </div>
    </div>
  )
}

export default Modalidad
