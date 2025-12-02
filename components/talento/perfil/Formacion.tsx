import React from 'react'
import { FaGraduationCap } from 'react-icons/fa'

interface FormacionProps {
    educations: {
      title: string;
      school: string;
      start_at: string;
      end_at: string;
      description: string;
    }[];
  };


const Formacion = ({educations}: FormacionProps) => {
  return (
    <div className="flex flex-col justify-center gap-8 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-600/60 shadow-2xl p-6 rounded-lg basis-1/2">
        <div className="flex items-center gap-3">
            <FaGraduationCap className="text-orange-400 text-3xl" />
            <h2 className="text-2xl text-white font-semibold">Formación</h2>
        </div>

        <div className="flex flex-col gap-4 mt-4">
            {educations?.length ? (
            educations.map((edu, i) => (
                <div
                key={i}
                className="bg-slate-700/50 p-4 rounded-lg flex flex-col gap-2"
                >
                <h3 className="text-white text-xl font-bold">
                    {edu.title}
                </h3>
                <p className="text-red-300">{edu.school}</p>
                <span className="text-gray-400 rounded-4xl">
                    {new Date(edu.start_at).getFullYear()} -{" "}
                    {new Date(edu.end_at).getFullYear()}
                </span>
                </div>
            ))
            ) : (
            <p className="text-white/60">No hay educación registrada.</p>
            )}
        </div>
    </div>
  )
}

export default Formacion
