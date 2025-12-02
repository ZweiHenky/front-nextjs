import React from 'react'
import { IoLanguage } from 'react-icons/io5';

interface IdiomasProps {

    languages?: {
        key: string;
        value: string;
    }[];

  }

const Idiomas = ({languages}:IdiomasProps) => {
  return (
    <div className="flex flex-col gap-8 bg-gradient-to-br from-slate-800/80 via-slate-700/70 to-slate-600/60 shadow-2xl p-6 rounded-lg basis-1/2">
        <div className="flex items-center gap-3">
            <IoLanguage className="w-8 h-8 text-orange-400" />
            <h2 className="text-2xl text-white font-semibold">Idiomas</h2>
        </div>

        <div className="flex flex-col gap-4 mt-4">
            {Array.isArray(languages) &&
            languages.length > 0 ? (
            languages.map((lang, i) => {
                const name = lang.key || "Idioma desconocido";
                const level = lang.value || "Nivel no definido";

                const levelClass =
                level.toLowerCase() === "nativo"
                    ? "bg-green-600 text-white"
                    : level.toLowerCase().includes("avanzado")
                    ? "bg-orange-500 text-white"
                    : "bg-slate-600 text-white";

                return (
                <div
                    key={i}
                    className="bg-slate-700/50 p-4 rounded-lg flex flex-col gap-4"
                >
                    <h3 className="text-white text-lg font-bold">{name}</h3>
                    <span
                    className={`px-2 py-1 text-sm rounded-full font-medium w-max ${levelClass}`}
                    >
                    {level}
                    </span>
                </div>
                );
            })
            ) : (
            <p className="text-white/60">No se registraron idiomas.</p>
            )}
        </div>
    </div>
  )
}

export default Idiomas
