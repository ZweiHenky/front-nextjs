import { redirect } from 'next/navigation';
import React from 'react'
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'

interface PostulacionProps {
    id: string;
    title: string;
    created_at: string;
    status: string;
    current_stage?: {
        name_stage: string;
    } | null;
    job_id: string;
}

type EstadoTexto = {
    [key: string]: string;
};

// Mapeo de estados internos a texto amigable
const estadoTexto: EstadoTexto = {
    "sourced": "Inscrito",
    // "Entrevista Cliente": "En revisión",
    // "Enviado a Comercial": "En entrevista",
    "Entrevista Reclutador": "En proceso",
    // "Enviado a Cliente": "Se ha enviado al cliente",
    "Seleccionado": "Seleccionado",
};

// Define un mapeo de colores Tailwind:
const estadoColor: Record<string, string> = {
    "sourced": "bg-blue-500",
    // "Entrevista Cliente": "bg-yellow-500",
    // "Enviado a Comercial": "bg-sky-400",
    "Entrevista Reclutador": "bg-red-500",
    // "Enviado a Cliente": "bg-purple-600",
    "Seleccionado": "bg-green-600",
    "default": "bg-gray-500",
};

const Tarjeta = ({id, title, created_at, status, current_stage, job_id}:PostulacionProps) => {
  return (
    <li
        key={id}
        onClick={()=> redirect(`/talento/mis-postulaciones/${job_id}`)}
        className="w-full cursor-pointer bg-slate-800 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-200 hover:scale-[1.01] border border-slate-700 hover:border-slate-600"
    >
        <div className="flex items-start space-x-4">
        <div className="relative">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white border-2">
            <FaBriefcase className="w-5 h-5" />
            </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
        </div>

        <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-2">
            {title}
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-2">
                <FaCalendarAlt className="text-orange-400" />
                <strong>Fecha de postulación:</strong>
                <span className=" text-white px-3 py-1 rounded">
                {new Date(created_at).toLocaleDateString()}
                </span>
            </span>

            <span className="flex items-center gap-2">
                {/* <strong>Estado:</strong> */}
                <div
                className={`
                w-4 h-4 rounded-full
                ${
                    current_stage?.name_stage
                    ? estadoColor[current_stage.name_stage] ??
                        estadoColor.default
                    : status === "active"
                    ? estadoColor.review
                    : estadoColor.default
                }
                `}
                />
                <span className="text-slate-300">
                {current_stage?.name_stage
                    ? estadoTexto[current_stage.name_stage] ??
                    current_stage.name_stage
                    : status === "active"
                    ? "Activa"
                    : status}
                </span>
            </span>
            </div>
        </div>
        </div>
    </li>
)
}

export default Tarjeta
