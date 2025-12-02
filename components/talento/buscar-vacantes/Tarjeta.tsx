import { ClockIcon } from '@heroicons/react/24/outline'
import { formatDistanceToNow } from 'date-fns';
import { BriefcaseIcon } from 'lucide-react'
import { redirect } from 'next/navigation';
import { FaBriefcase } from 'react-icons/fa'

interface JobProps {
    id: number;
    title: string;
    work_modality: string;
    created_at?: string;
}

const Tarjeta = ({id, title, work_modality, created_at}:JobProps) => {
  return (
    <div
        key={id}
        className="bg-slate-800 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-200 hover:scale-[1.01] border border-slate-700 hover:border-slate-600 w-full"
    >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            {/* Avatar */}
            <div className="hidden sm:relative sm:flex-shrink-0 sm:block">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    <FaBriefcase className="w-6 h-6" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            {/* Info */}
            <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-2">
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                            {title}
                        </h3>
                        <p className="text-slate-300 flex flex-wrap items-center gap-2 text-sm">
                        <BriefcaseIcon className="w-5 h-5 text-orange-400" />
                        {work_modality}
                        <span className="mx-2 hidden sm:inline">|</span>
                        <ClockIcon className="w-5 h-5 text-orange-400" />
                        <span className="text-gray-400">
                            {created_at
                            ? formatDistanceToNow(new Date(created_at), {
                                addSuffix: true,
                                })
                            : "Fecha no disponible"}
                        </span>
                        </p>
                    </div>
                    
                        <button
                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition w-full sm:w-auto cursor-pointer"
                            onClick={()=>redirect(`/talento/buscar-vacantes/${id}`)}
                        >
                            Ver más
                        </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Tarjeta
