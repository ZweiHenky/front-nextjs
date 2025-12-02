import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'

export const Header = () => {

    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)

  return (
    <>
        <header className="flex items-center justify-between px-6 md:px-16 lg:px-24 py-4 md:py-6 border-b border-white/10 h-[10dvh]">
            <div className="flex items-center gap-6 md:gap-12">
            <h1 className="text-xl md:text-2xl font-bold text-white">Azkait</h1>
            <nav className="hidden lg:flex gap-8">
                <Link href="#" className="text-gray-300 hover:text-[#FF7A00] text-sm transition-colors">
                Blog
                </Link>
                <Link href="#" className="text-gray-300 hover:text-[#FF7A00] text-sm transition-colors">
                For tech talent
                </Link>
                <Link href="#" className="text-gray-300 hover:text-[#FF7A00] text-sm transition-colors">
                Find tech talent
                </Link>
            </nav>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:flex items-center gap-2 md:gap-3">
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                    variant="outline"
                    className="border-2 border-[#FF7A00] text-white hover:bg-[#FF7A00]/10 rounded-full px-3 md:px-5 bg-transparent text-xs md:text-sm flex items-center gap-1 transition-all"
                    >
                    <span>Log in</span>
                    <ChevronDown className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                
                <DropdownMenuContent align="end" className="w-40 bg-[#0A1628] border-[#1A2942] text-white">
                    <DropdownMenuItem className="cursor-pointer hover:bg-[#0A1628]/20 focus:bg-[#0A1628]/20" asChild>
                        <Link href="/talento/login">
                            Talent
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer hover:bg-[#0A1628]/20 focus:bg-[#0A1628]/20" asChild>
                        <Link href="/empresas/login-empresas">
                            Company
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button className="bg-[#FF7A00] hover:bg-[#FF8C1A] text-white rounded-full px-5 md:px-6 text-xs md:text-sm flex items-center gap-1 transition-all shadow-lg shadow-[#FF7A00]/20">
                    <span>Register</span>
                    <ChevronDown className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 bg-[#0A1628] border-[#1A2942] text-white">
                    <DropdownMenuItem className="cursor-pointer hover:bg-[#0A1628]/20 focus:bg-[#0A1628]/20" asChild>
                        <Link href="/talento/register">
                            Talent
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer hover:bg-[#0A1628]/20 focus:bg-[#0A1628]/20" asChild>
                        <Link href="/empresas/register-empresas">
                            Company
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-white hover:text-[#FF7A00] transition-colors"
                aria-label="Toggle menu"
            >
                {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                )}
            </button>
            </div>
        </header>

        {mobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-50 bg-[#00122B]/98 backdrop-blur-lg">
                <div className="flex flex-col h-full">
                    {/* Mobile header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                    <h1 className="text-xl font-bold text-white">Azkait</h1>
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        className="p-2 text-white hover:text-[#FF7A00] transition-colors"
                        aria-label="Close menu"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    </div>

                    {/* Mobile navigation */}
                    <nav className="flex-1 px-6 py-8 space-y-6 overflow-y-auto">
                    <Link
                        href="#"
                        className="block text-lg text-gray-300 hover:text-[#FF7A00] transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Blog
                    </Link>
                    <Link
                        href="#"
                        className="block text-lg text-gray-300 hover:text-[#FF7A00] transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        For tech talent
                    </Link>
                    <Link
                        href="#"
                        className="block text-lg text-gray-300 hover:text-[#FF7A00] transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Find tech talent
                    </Link>

                    <div className="pt-6 border-t border-white/10 space-y-4">
                        <div>
                        <p className="text-sm text-gray-400 mb-2">Log in as:</p>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-3 bg-[#0A1628] border border-white/10 hover:border-[#FF7A00] rounded-lg text-white transition-all">
                            Talent
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-[#0A1628] border border-white/10 hover:border-[#FF7A00] rounded-lg text-white transition-all">
                            Company
                            </button>
                        </div>
                        </div>

                        <div>
                        <p className="text-sm text-gray-400 mb-2">Register as:</p>
                        <div className="space-y-2">
                            <button className="w-full text-left px-4 py-3 bg-[#FF7A00] hover:bg-[#FF8C1A] rounded-lg text-white font-semibold transition-all">
                            Talent
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-[#FF7A00] hover:bg-[#FF8C1A] rounded-lg text-white font-semibold transition-all">
                            Company
                            </button>
                        </div>
                        </div>
                    </div>
                    </nav>
                </div>
            </div>
        )}
    </>
    
  )
}
