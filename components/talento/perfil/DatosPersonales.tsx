import { BriefcaseIcon, EnvelopeIcon, MapPinIcon, PhoneIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import React from 'react'

interface DatosPersonalesProps {

    full_name?: string;
    email?: string;
    phone?: string;
    location?: string;
    curriculum?: {
        title?: string;
    };

}

const DatosPersonales = ({full_name, email, phone, location, curriculum} : DatosPersonalesProps) => {
  return (
    <div className="flex flex-col gap-6 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-600/60 shadow-2xl p-6 rounded-lg w-full md:w-[40%] transition-transform duration-300 hover:shadow-amber-950 hover:shadow-sm hover:scale-101 border-2 border-[#5b3b35]">
        {/* Nombre */}
        <h2 className="text-3xl text-orange-300 font-bold text-center md:text-left flex items-center gap-2">
            <UserCircleIcon className="h-6 w-6 text-orange-400" />

            {full_name || "Nombre no disponible"}
        </h2>

        {/* Título profesional */}
        <h3 className="text-xl text-orange-200 text-center md:text-left flex items-center gap-2">
            <BriefcaseIcon className="h-5 w-5 text-orange-300" />
            {curriculum?.title || "Título profesional"}
        </h3>

        {/* Datos de contacto */}
        <div className="flex flex-col gap-10 mt-8">
            {email && (
            <div className="flex items-center gap-3 text-white">
                <EnvelopeIcon className="h-5 w-5 text-orange-300" />
                <span>{email}</span>
            </div>
            )}
            {phone && (
            <div className="flex items-center gap-3 text-white">
                <PhoneIcon className="h-5 w-5 text-orange-300" />
                <span>{phone}</span>
            </div>
            )}
            {location && (
            <div className="flex items-center gap-3 text-white">
                <MapPinIcon className="h-5 w-5 text-orange-300" />
                <span>{location}</span>
            </div>
            )}
        </div>

    </div>
  )
}

export default DatosPersonales
