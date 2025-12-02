import { BriefcaseIcon, MapPinIcon } from '@heroicons/react/24/outline'
import React from 'react'

interface InformacionPuestoProps {
    contractType?: string;
    occupation?: string;
    experience_years?: number;
    address?: {
        address?: string;
        city?: string;
        state?: string;
        postal_code?: string;
        country?: string;
    };
}


const InformacionPuesto = ({ contractType, occupation, experience_years, address}: InformacionPuestoProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br  border border-slate-600 rounded-lg p-6 space-y-2">
        <h3 className="text-white font-semibold text-xl mb-3 flex items-center gap-3">
            <span className="bg-green-500/20 p-2 rounded-lg">
            <BriefcaseIcon className="w-5 h-5 text-green-100" />
            </span>
            Información del Puesto
        </h3>
        <p>
            <strong className="text-white">Tipo de contrato:</strong>{" "}
            {contractType }
        </p>
        <p>
            <strong className="text-white">Ocupación:</strong>{" "}
            {occupation}
        </p>
        <p>
            <strong className="text-white">Experiencia requerida:</strong>{" "}
            {experience_years} años
        </p>
        </div>

        {address && (
        <div className="bg-gradient-to-br  border border-slate-600 rounded-lg p-6 space-y-2">
            <h3 className="text-white font-semibold text-xl mb-3 flex items-center gap-3">
            <span className="bg-purple-500/20 p-2 rounded-lg">
                <MapPinIcon className="w-5 h-5 text-purple-400" />
            </span>
            Ubicación
            </h3>
            <p className="text-white">
            {address.address}, {address.city},
            {address.state}, {address.postal_code},{" "}
            {address.country}
            </p>
        </div>
        )}
    </div>
  )
}

export default InformacionPuesto
