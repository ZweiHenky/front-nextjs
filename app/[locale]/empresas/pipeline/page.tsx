'use client'
import { Suspense, useEffect } from "react";
import Pipeline from "./components/PipelineView";
import { useSessionStore } from "../zustand/session";
import api from "../zustand/interceptor";




export default function PipelinePage() {

  const {setViewsProfiles, company_id} = useSessionStore()

  useEffect(() => {
    const getViewsProfiles = async () =>{
      const res = await api.get(`/api/v1/company/viewsProfile/${company_id}`)
      setViewsProfiles(res.data)
    }

    getViewsProfiles()
    
  }, [])
  

  return (
    <Suspense fallback={<div className="text-white p-4">Cargando pipeline...</div>}>
      <Pipeline />
    </Suspense>
  );
}