import { Button } from '@/components/ui/button'
import { useTranslate } from '@/hooks/useTranslate'
import { esLanding } from '@/translate/es/landing'
import React from 'react'

const directories = {
    es: esLanding
}

export const ContainerContact = () => {

    const { locale, getDictionary } = useTranslate(directories)

    const { contact } = getDictionary(locale)

  return (
    <div className="relative bg-linear-to-br from-[#0A1628]/95 via-[#00122B]/98 to-[#0A1628]/95 backdrop-blur-xl border-2 border-[#FF7A00]/40 rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-[#FF7A00] rounded-tl-3xl opacity-50" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-[#FF7A00] rounded-br-3xl opacity-50" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
                {contact.title.split(' ').slice(0, -2).join(' ')}{" "}
            <span className="bg-linear-to-r from-[#FF7A00] to-[#FFAA55] bg-clip-text text-transparent">
                {contact.title.split(' ').slice(-2).join(' ')}
            </span>
            </h2>

            <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-3 md:mb-4 leading-relaxed max-w-4xl mx-auto">
            {contact.subtitle}
            </p>
            <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-8 md:mb-10 leading-relaxed">
            {contact.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 md:mb-10">
            <Button className="w-full sm:w-auto  bg-linear-to-r from-[#FF7A00] to-[#FF9933] hover:from-[#FF8C1A] hover:to-[#FFA544] text-white rounded-xl px-8 md:px-10 py-5 md:py-6 text-base md:text-lg font-bold transition-all shadow-2xl shadow-[#FF7A00]/50 hover:scale-105 group">
                {contact.button}
                <svg
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </Button>

            <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 rounded-xl px-8 md:px-10 py-5 md:py-6 text-base md:text-lg font-bold bg-transparent transition-all"
            >
                {contact.button2}
            </Button>
            </div>

            {/* Microcopy / Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm md:text-base text-gray-400">
            <div className="flex items-center gap-2">
                <span className="text-[#FF7A00] text-lg">🧠</span>
                <span>{contact.microcopy}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full" />
            <div className="flex items-center gap-2">
                <span className="text-[#FF7A00] text-lg">🌎</span>
                <span>{contact.microcopy2}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full" />
            <div className="flex items-center gap-2">
                <span className="text-[#FF7A00] text-lg">🔐</span>
                <span>{contact.microcopy3}</span>
            </div>
            </div>
        </div>
        </div>
  )
}
