"use client"
import React, { useEffect, useState } from 'react'
import { LayoutMain } from '@/layouts/LayoutMain'
import DatosPersonales from '@/components/talento/perfil/DatosPersonales'
import ResumenProfesional from '@/components/talento/perfil/ResumenProfesional'
import { Candidate } from '@/app/[locale]/talento/types/candidate';
import { fetchPostulaciones, getCandidateInfo } from '@/utils/api';
import StackTecnologico from '@/components/talento/perfil/StackTecnologico'
import HabilidadesClave from '@/components/talento/perfil/HabilidadesClave'
import Trayectoria from '@/components/talento/perfil/Trayectoria'
import Formacion from '@/components/talento/perfil/Formacion'
import Idiomas from '@/components/talento/perfil/Idiomas'
import toast from 'react-hot-toast'
import { useStorePostulaciones } from '@/store/talento/useStorePostulaciones'
import Loader from '@/components/Loader'
import { useSessionStore } from '@/store/auth/useSessionStore'
import { useRouter } from 'next/navigation';
import { useSessionStore as useSessionStoreCompany } from "../empresas/zustand/session";


export default function Page() {

  const router = useRouter();

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { setPostulaciones } = useStorePostulaciones();
  const { setCv, accessTokenTalento } = useSessionStore()
  const { accessTokenCompany } = useSessionStoreCompany()

  const fetchCandidate = async (candidateId: number) => {
    try {
      const data = await getCandidateInfo(candidateId.toString());
      setCandidate(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const obtenerPostulaciones = async (candidate_id: string) => {
    try {
      const data = await fetchPostulaciones(candidate_id);
      setPostulaciones(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
      toast.error(message);
    }
  };

  useEffect(() => {
      

    if (!accessTokenTalento) router.push("/talento/login"); 
    if(accessTokenCompany) router.push("/empresas/landing");



  }, [router])

  useEffect(() => {
    const sessionCandidateStr = localStorage.getItem("talento-session-storage");
    const sessionCandidate = sessionCandidateStr ? JSON.parse(sessionCandidateStr) : null;
  
    const idTalento = sessionCandidate?.state?.idTalento;
    if (idTalento) fetchCandidate(idTalento);
    else {
      setError("No se encontró el candidato en sesión.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (candidate?.id) obtenerPostulaciones(candidate.id);
  }, [candidate]);

  useEffect(() => {
    if (candidate?.curriculum.cv_url) setCv(candidate.curriculum.cv_url);
  }, [candidate]);

  return (
    <LayoutMain>
      {loading && (
        <Loader label='Cargando información del usuario...' />
      )}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && candidate && (
        <article className="flex flex-col gap-10">
          <section className="flex flex-col md:flex-row gap-5">
            <DatosPersonales
              full_name={candidate.full_name}
              email={candidate.email}
              phone={candidate.phone}
              location={candidate.location}
              curriculum={candidate.curriculum}
            />

            <ResumenProfesional curriculum={candidate.curriculum} />
          </section>

          <section className="flex flex-col sm:flex-row gap-5">
            <StackTecnologico curriculum={candidate.curriculum} />
            <HabilidadesClave curriculum={candidate.curriculum} />
          </section>

          <section className="w-full">
            <Trayectoria experiences={candidate.curriculum.experiences || []} />
          </section>

          <section className="flex flex-col sm:flex-row gap-5">
            <Formacion educations={candidate.curriculum.educations || []} />
            <Idiomas languages={candidate.curriculum.languages || []} />
          </section>
        </article>
      )}
    </LayoutMain>
  );
}
