import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PostulacionesState {
  postulaciones: Postulacion[];
  setPostulaciones: (postulaciones: Postulacion[]) => void;
}

interface Postulacion {
  id: string
  title: string
  job_id: string
  status: string
  is_applied: boolean
  created_at: string
  updated_at: string
  current_stage: {
    name_stage: string
  }
}

export const useStorePostulaciones = create<PostulacionesState>()(
  persist(
    (set) => ({
      postulaciones: [],
      setPostulaciones: (data) => set({ postulaciones: data }),
    }),
    {
      name: 'postulaciones-storage',
    }
  )
)