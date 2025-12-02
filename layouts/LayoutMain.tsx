import Header from '@/components/shared/Header'
import SideBar from '@/components/shared/SideBar'
import { useSessionStore } from '@/store/auth/useSessionStore';
import { useRouter } from 'next/navigation';
import React, { ReactNode, useEffect } from 'react'
import { Toaster } from 'react-hot-toast';

interface LayoutMainProps {
  children: ReactNode;
}

export const LayoutMain = ({children}: LayoutMainProps) => {

  const { accessTokenTalento, hasHydrated } = useSessionStore()
  const router = useRouter()

  useEffect(() => {

    if(!hasHydrated) return

    if (!accessTokenTalento) {
      router.replace('/talento/login') // reemplaza la ruta actual
    }
  }, [accessTokenTalento, router, hasHydrated])

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white">
        <Header />
        <div className="flex flex-1">
          <SideBar/>
          <main className="flex-grow p-6 bg-slate-800">
            {children}
          </main>
        </div>

        <Toaster
          position="top-right"

        />

    </div>
  )
}
