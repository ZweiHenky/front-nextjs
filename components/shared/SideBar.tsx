"use client"

import {
    Search, User, Send,
    Bookmark, Menu, Plus,
    UserSearch, BrainCircuit
} from "lucide-react"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { useState } from "react"
import { useSessionStore } from "@/store/auth/useSessionStore"
import Link from "next/link"
import { usePathname } from "next/navigation"



  const links = [
    { href: "/talento", label: "Mi Perfil", icon: <Plus className="w-5 h-5" /> },
    { href: "/talento/mis-postulaciones", label: "Mis vacantes", icon: <UserSearch className="w-5 h-5" /> },
    { href: "/talento/buscar-vacantes", label: "Buscar Vacantes", icon: <Search className="w-5 h-5" /> },
  ];


export default function SideBar({ className = "" }: { className?: string }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    // const name = useSessionStore((state) => state.userName) || "Usuario";}
    const {userName} = useSessionStore()
    const { cv } = useSessionStore()
    const pathname = usePathname();


    return (
        <div className=" bg-slate-900 flex-col flex sticky top-[12dvh] h-[88dvh] z-50">
            {/* Mobile Toggle Button */}
            <div className="lg:hidden p-4">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="text-white bg-slate-800 p-2 rounded-md hover:bg-slate-700"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64">
                <div className={`bg-slate-800 border-r border-slate-700 h-[90dvh] flex flex-col ${className}`}>
                    {/* User Section */}
                    <div className="p-4 lg:p-6 border-b border-slate-700">
                        <div className="flex items-center justify-center space-x-3 mb-4">
                            <div className="relative">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-slate-600 rounded-full mx-auto flex items-center justify-center">
                                    <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-300" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 lg:w-6 lg:h-6 bg-orange-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs">✓</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-orange-400 text-sm text-center">👋 ¡Bienvenido, {userName}!</p>
                    </div>

                    {/* Navigation */}
                    <nav className="p-4 space-y-2">
                        {links.map((link) => (
                            <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                                pathname === link.href
                                ? "bg-slate-700 text-white"
                                : "text-gray-300 hover:text-white hover:bg-slate-700"
                            }`}
                            >
                            {link.icon}
                            <span>{link.label}</span>
                            </Link>
                        ))}

                        <Link
                            href={cv ? cv : "#"}
                            target="_blank"
                            className="flex items-center space-x-3 px-3 py-2 bg-orange-500 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                        >
                            <BrainCircuit className="w-5 h-5" />
                            <span>Ver CV</span>
                        </Link>

                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-slate-700 mt-auto">
                        <div className="text-center">
                            <div className="w-8 h-1 bg-orange-500 mx-auto mb-2"></div>
                            <p className="text-gray-400 text-sm">Plataforma Azkait</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                  <SheetTitle className="sr-only">Menú lateral</SheetTitle> 
                <SheetContent side="left" className="p-0 w-64 bg-slate-800 border-slate-700 h-screen">
                    <div className={`bg-slate-800 border-r border-slate-700 h-full flex flex-col ${className}`}>
                        {/* User Section */}
                        <div className="p-4 border-b border-slate-700">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center">
                                        <User className="w-5 h-5 text-gray-300" />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs">✓</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-orange-400 text-sm">👋 ¡Bienvenido, Usuario!</p>
                        </div>

                        {/* Navigation */}
                        <nav className="p-4 space-y-2">
                            <Link href="/empresas/CrearVacante" className="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                                <Send className="w-5 h-5" />
                                <span>Crear Vacante</span>
                            </Link>
                            <Link href="/empresas/mis-vacantes" className="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                                <Search className="w-5 h-5" />
                                <span>Mis Vacantes</span>
                            </Link>
                            <Link href="/empresas/buscar-candidatos" className="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                                <Bookmark className="w-5 h-5" />
                                <span>Buscar Candidatos</span>
                            </Link>
                             <Link href="/empresas/ia" className="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                                <BrainCircuit className="w-5 h-5" />
                                <span>Recomendados por IA</span>
                            </Link>
                        </nav>

                        {/* Footer */}
                        <div className="p-4 border-t border-slate-700 mt-auto">
                            <div className="text-center">
                                <div className="w-8 h-1 bg-orange-500 mx-auto mb-2"></div>
                                <p className="text-gray-400 text-sm">Plataforma Azkait</p>
                            </div>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    )
}
