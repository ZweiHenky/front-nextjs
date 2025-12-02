'use client';

import { usePathname, useRouter } from 'next/navigation';
import Header from './componentes/Header';
import SideBar from './componentes/SideBar';
import { useEffect, useState } from 'react';
import { useSessionStore } from './zustand/session';
import { useSessionStore as useSessionStoreTalento } from "@/store/auth/useSessionStore";

const publicPaths = [
  '/empresas/login-empresas',
  '/empresas/register-empresas',
  '/empresas/landing',
  '/empresas/caducada',
];

export default function EmpresasLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { accessTokenCompany, hasHydrated } = useSessionStore();
  const { accessTokenTalento } = useSessionStoreTalento();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;

    // Check if current path is public (checking if it includes the path to handle locales)
    const isPublic = publicPaths.some(path => pathname?.includes(path));

    if (isPublic) {
      setIsAuthorized(true);
      return;
    }

    // Auth checks for private routes
    if (!accessTokenCompany) {
      router.push('/empresas/login-empresas');
      return;
    }

    if (accessTokenTalento) {
      router.replace("/talento/");
      return;
    }

    setIsAuthorized(true);

  }, [pathname, accessTokenCompany, accessTokenTalento, router, hasHydrated]);

  if (!hasHydrated || !isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const isPublic = publicPaths.some(path => pathname?.includes(path));

  if (isPublic) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white">
      <Header />
      <div className="flex flex-1">
        <SideBar />
        <main className="flex-1 p-6 bg-slate-800 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
