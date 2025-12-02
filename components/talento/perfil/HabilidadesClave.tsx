import React from 'react'
import { GiSkills } from 'react-icons/gi';

interface HabilidadesClaveProps {

    curriculum?: {
        soft_skills?: string[];
    };

}

const HabilidadesClave = ({curriculum}:HabilidadesClaveProps) => {
  return (

    <div className="flex flex-col justify-center gap-8 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-800/60 shadow-2xl p-6 rounded-lg basis-1/2">
        <h2 className="text-2xl text-white flex items-center gap-2">
            <GiSkills className="text-orange-400" />
            Habilidades Clave
        </h2>
        {curriculum?.soft_skills?.length ? (
            <div className="flex flex-wrap gap-4 mt-4">
            {curriculum.soft_skills.map((soft_skills, i) => (
                <span
                key={i}
                className="bg-orange-400/20 text-orange-100 px-4 py-2 rounded-lg"
                >
                {soft_skills}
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

export default HabilidadesClave
