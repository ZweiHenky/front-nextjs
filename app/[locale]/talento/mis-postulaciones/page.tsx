'use client'
import Tarjeta from '@/components/talento/postulaciones/Tarjeta';
import { LayoutMain } from '@/layouts/LayoutMain'
import { useSessionStore } from '@/store/auth/useSessionStore';
import { useStorePostulaciones } from '@/store/talento/useStorePostulaciones';
import { fetchPostulaciones } from '@/utils/api';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect } from 'react'

const MisPostulaciones = () => {

  const { postulaciones, setPostulaciones } = useStorePostulaciones();
  const {accessTokenTalento} = useSessionStore();
  const [error, setError] = React.useState<string | null>(null);

  const obtenerPostulaciones = async (candidate_id: string) => {
    try {
      const data = await fetchPostulaciones(candidate_id);
      setPostulaciones(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
    }
  };

  useEffect(() => {
    
    if (accessTokenTalento) {
      const decoded = jwtDecode<{id_viterbit:string}>(accessTokenTalento || "");
      if (!decoded.id_viterbit) return 
      const idViterbit = decoded.id_viterbit 
      obtenerPostulaciones(idViterbit);
    }
    
  }, [accessTokenTalento]);

  return (
    <LayoutMain>

      <div className="p-4 w-full text-white rounded min-h-screen">
        {/* Encabezado alineado a la izquierda */}
        <div className="mb-8 text-left">
          <h1 className="text-3xl font-bold mb-2">Mis Postulaciones</h1>
          <p className="text-slate-300">
            Aquí puedes ver el estado de todas tus postulaciones enviadas.
          </p>
        </div>
      
            <ul className="space-y-4 w-full">

              {error && <p className="text-red-500">{error}</p>}

              {
                postulaciones.length > 0 
                ?
                postulaciones.map((post) => (
                  <Tarjeta 
                    key={post.id}
                    id={post.id}
                    title={post.title}
                    created_at={post.created_at}
                    status={post.status}
                    current_stage={post.current_stage}
                    job_id={post.job_id}
                  />
                ))
                :
                ''
              }
            </ul>
          </div>
    </LayoutMain>
  )
}

export default MisPostulaciones
