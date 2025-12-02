'use client';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSessionStore } from '../zustand/session';
import Image from 'next/image';
import { esLandingCompany } from '@/translate/es/landingCompany';
import { useTranslate } from '@/hooks/useTranslate';

const directories = {
    es: esLandingCompany
}

export default function Header() {

  const { locale, getDictionary } = useTranslate(directories)

  const {header} = getDictionary(locale)

  const router = useRouter();
  const clearSession = useSessionStore((state) => state.clearSession);

  const handleLanding = () => {
    router.push('/empresas/landing');
  };

  const handleLogout = () => {
    clearSession();
    setTimeout(() => {
      router.refresh(); 
      router.push('/');
    }, 0); 
  };

  return (
    <div className="bg-slate-800 border-b border-slate-700 w-full h-[12dvh] sticky top-0 z-50">

        <div className="flex items-center h-full justify-between w-full px-3">
          {/* Logo que es solo la imagen */}
          <div
            onClick={handleLanding}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <Image
              src="/Hire.png"
              alt="Logo Hire, Ir a la pantalla de inicio"
              width={150}
              height={150}
            />
          </div>

          {/* Botón de cerrar sesión */}
          <button
            onClick={handleLogout}
            className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>{header.button}</span>
          </button>
      </div>
    </div>
  );
}
