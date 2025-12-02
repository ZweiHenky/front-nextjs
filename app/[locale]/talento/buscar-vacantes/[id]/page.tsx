'use client';
import { JobDetail } from '@/app/[locale]/talento/types/job';
import Loader from '@/components/Loader';
import Descripcion from '@/components/talento/postulaciones/InformacionPostulacion/Descripcion';
import InformacionPuesto from '@/components/talento/postulaciones/InformacionPostulacion/InformacionPuesto';
import Modalidad from '@/components/talento/postulaciones/InformacionPostulacion/Modalidad';
import Requerimientos from '@/components/talento/postulaciones/InformacionPostulacion/Requerimientos';
import { LayoutMain } from '@/layouts/LayoutMain';
import { useSessionStore } from '@/store/auth/useSessionStore';
import { getJobDetail, postulateToJob } from '@/utils/api';
import { BriefcaseIcon } from '@heroicons/react/24/outline';
import { jwtDecode } from 'jwt-decode';
import { redirect } from 'next/navigation';
import { useEffect, useState, use  } from 'react';
import {toast} from 'react-hot-toast';

interface InfoPostulacionProps {
  params: Promise<{ id: string }>;
}

const InfoVacante = ({params}:InfoPostulacionProps) => {

    const { id } = use(params);

    const [jobDetail, setJobDetail] = useState<JobDetail | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const {accessTokenTalento} = useSessionStore();

    const fetchData = async() => {
        try {
        const job = await getJobDetail(id);
        console.log(job);
        
        setJobDetail(job);
        } catch (err: unknown) {
        if (err instanceof Error) {
            setError(err.message);
        }
        } finally {
        setLoading(false);
        }
    }

    const handlePostulation = async () => {

        const decoded = jwtDecode<{id_viterbit:string}>(accessTokenTalento || "");
        const candidateViterbitId = decoded.id_viterbit ?? null;

        if (!candidateViterbitId) {
            setError("ID del candidato no disponible. Inicia sesión.");
            return;
        }

        try {

            await postulateToJob(candidateViterbitId, id);
            toast.success("Postulación exitosa");
            setTimeout(() => {
                  redirect("/talento/mis-postulaciones");
            }, 2000);

        } catch (err: unknown) {
            if (err instanceof Error) {
                toast.error(err.message || "Ocurrió un error al postularte.");
            }
        }
    };

    useEffect(() => {

        if (id) {
            fetchData();
        }
    }, [id]);

    

    return (
        <LayoutMain>
        
            {loading && <Loader label='Cargando informacion de la vacante' />}

            {error && <div className="text-red-500">Error: {error}</div>}

            {
            !loading && !error && jobDetail && 
                <div
                    className="w-full flex items-center justify-center "
                >
                    <div className="relative w-full text-white bg-gradient-to-br rounded-xl shadow-xl overflow-hidden">
                        <div className="relative z-10 p-8 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center border-2 border-orange-300">
                                    <BriefcaseIcon className="w-6 h-6 text-white" />
                                </div>

                                <h1 className="text-3xl font-bold text-white">
                                    {jobDetail?.title}
                                </h1>
                            </div>

                            <Modalidad
                                modality={jobDetail?.work_modality}
                            />

                            <Descripcion 
                                description={jobDetail?.description}
                            />

                            <Requerimientos
                                requirements={jobDetail?.requirements}
                            />

                            <InformacionPuesto
                                address={jobDetail.address}
                                contractType={jobDetail.contract_type?.name}
                                occupation={jobDetail.occupation}
                                experience_years={jobDetail.experience_years}

                            />

                            <button
                            className="mt-4 px-6 py-2 bg-orange-400 hover:bg-orange-500 rounded-md text-white font-semibold transition mx-auto block"
                            onClick={handlePostulation}
                            >
                            Confirmar postulación
                            </button>
                        </div>
                    </div>
                </div>
                
            }

        </LayoutMain>
    );
}

export default InfoVacante
