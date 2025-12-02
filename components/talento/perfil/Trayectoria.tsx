import React from 'react'
import { FaSuitcase } from 'react-icons/fa'

interface TrayectoriaProps {
  experiences: {
    title: string;
    company: string;
    start_at: string;
    end_at: string;
    description: string;
    skills?: string[];
    soft_skills?: string[];
  }[];
}

const Trayectoria = ({experiences}:TrayectoriaProps) => {
  return (
    <div className="flex flex-col justify-center gap-8 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-600/60 shadow-2xl p-4 md:p-6 rounded-lg w-full relative overflow-hidden">
        <h2 className="text-xl md:text-2xl text-white mb-4 md:mb-6 font-semibold flex items-center gap-2">
            <FaSuitcase className="text-orange-400 w-5 h-5" />
            Trayectoria Profesional
        </h2>


        {/* Barra vertical decorativa: oculta en pantallas pequeñas */}
        <div className="hidden sm:block absolute left-6 top-16 bottom-8 w-[3px] bg-orange-300/70 rounded"></div>

        <article className="flex flex-col gap-8 sm:pl-12 relative z-10">
            {experiences?.length ? (
            experiences.map((exp, i) => (
                <div
                key={i}
                className="relative bg-slate-700/50 p-4 md:p-6 rounded-lg flex flex-col gap-4"
                >
                {/* Puntito naranja decorativo: visible desde sm */}
                <span className="hidden sm:block absolute left-[-30px] top-4 w-3 h-3 bg-orange-300 rounded-full border-2 border-orange-400"></span>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <h3 className="text-white text-xl md:text-2xl font-bold">
                    {exp.title}
                    </h3>
                    <span className="text-white bg-orange-500 rounded-full px-3 py-1 text-sm">
                    {new Date(exp.start_at).toLocaleString("default", {
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                    })}{" "}
                    -{" "}
                    {exp.end_at
                        ? new Date(exp.end_at).toLocaleString("default", {
                            month: "long",
                            year: "numeric",
                            timeZone: "UTC",
                        })
                        : "Presente"}
                    </span>
                </div>

                <p className="text-red-300 text-sm md:text-base">{exp.company}</p>
                <p className="text-gray-300 text-sm md:text-base">
                    {exp.description}
                </p>

                <div className="flex gap-2 flex-wrap">
                    {exp.skills?.map((skill, idx) => (
                    <span
                        key={idx}
                        className="rounded-full bg-red-300/20 border border-red-500 px-3 py-1 text-red-300 text-sm"
                    >
                        {skill}
                    </span>
                    ))}
                </div>
                </div>
            ))
            ) : (
            <p className="text-white/60">No hay experiencias registradas.</p>
            )}
        </article>
    </div>
  )
}

export default Trayectoria
