// store/session.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SessionState {
  accessTokenCompany: string | null;
  refreshTokenCompany: string | null;
  userName: string | null;
  emailCompany: string | null;
  idCompany: string | null;
  company_id:number | null
  viewsProfiles:string
  hasHydrated: boolean

  setSession: (
    accessTokenCompany: string,
    refreshTokenCompany: string,
    userName: string,
    emailCompany: string,
    // id del usuario en la base de datos
    idCompany: string,
    // id de la compañoa en la base de datos
    company_id:number,
  ) => void;

  updateTokens: (
    accessTokenCompany: string,
    refreshTokenCompany: string
  ) => void;

  clearSession: () => void;

  setViewsProfiles: (viewsProfiles:string) => void

  setHasHydrated: (state: boolean) => void; 
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      accessTokenCompany: null,
      refreshTokenCompany: null,
      userName: null,
      emailCompany: null,
      idCompany: null,
      company_id:null,
      hasHydrated: false,
      viewsProfiles:"",

      setSession: (
        accessTokenCompany,
        refreshTokenCompany,
        userName,
        emailCompany,
        idCompany,
        company_id
      ) =>
        set({
          accessTokenCompany,
          refreshTokenCompany,
          userName,
          emailCompany,
          idCompany,
          company_id
        }),

      updateTokens: (accessTokenCompany, refreshTokenCompany) =>
        set(() => ({
          accessTokenCompany,
          refreshTokenCompany,
        })),

      clearSession: () =>
        set({
          accessTokenCompany: null,
          refreshTokenCompany: null,
          userName: null,
          emailCompany: null,
          idCompany: null,
          company_id:null
        }),

      setViewsProfiles: (viewsProfiles:string) => set({viewsProfiles:viewsProfiles}),
      setHasHydrated: (state:boolean) => set({ hasHydrated: state }),
    }),
    {
      name: 'company-session-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    }
  )
);
