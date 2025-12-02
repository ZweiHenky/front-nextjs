// store/session.ts

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SessionState {
  accessTokenTalento: string | null;
  refreshTokenTalento: string | null;
  userName: string | null;
  emailTalento: string | null;
  idTalento: string | null;
  cv?: string | null;
  hasHydrated : boolean

  setSession: (
    accessTokenTalento: string,
    refreshTokenTalento: string,
    userName: string,
    emailTalento: string,
    idTalento: string
  ) => void;

  updateTokens: (
    accessTokenTalento: string,
    refreshTokenTalento: string
  ) => void;

  clearSession: () => void;

  setCv: (cv: string) => void;

  setHasHydrated: (state: boolean) => void; 
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      accessTokenTalento: null,
      refreshTokenTalento: null,
      userName: null,
      emailTalento: null,
      idTalento: null,
      hasHydrated: false,
      cv : null,

      setSession: (
        accessTokenTalento,
        refreshTokenTalento,
        userName,
        emailTalento,
        idTalento
      ) =>
        set({
          accessTokenTalento,
          refreshTokenTalento,
          userName,
          emailTalento,
          idTalento,
      }),

      updateTokens: (accessTokenTalento, refreshTokenTalento) =>
        set(() => ({
          accessTokenTalento,
          refreshTokenTalento,
      })),

      clearSession: () =>
        set({
          accessTokenTalento: null,
          refreshTokenTalento: null,
          userName: null,
          emailTalento: null,
          idTalento: null,
      }),
      setCv: (cv: string) => set({ cv }),

      setHasHydrated: (state:boolean) => set({ hasHydrated: state }),
    }),

    
    {
      name: 'talento-session-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
);
