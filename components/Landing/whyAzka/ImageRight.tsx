import { useTranslate } from '@/hooks/useTranslate'
import { esLanding } from '@/translate/es/landing'
import Image from 'next/image'
import React from 'react'

const dictionaries = {
    es: esLanding
}

export const ImageRight = () => {
    const {locale, getDictionary} = useTranslate(dictionaries)
    const { whyAzka } = getDictionary(locale)
    const { rightCard } = whyAzka

  return (
    <div className="relative h-[350px] md:h-[400px] lg:h-[500px]">
        {/* Background linear effects */}
        <div className="absolute inset-0 bg-linear-to-br from-[#1A3A52]/40 via-[#0F2942]/60 to-[#162E45]/40 rounded-2xl md:rounded-3xl backdrop-blur-sm border border-blue-400/30" />
        <div className="absolute top-10 right-10 w-24 md:w-32 h-24 md:h-32 bg-[#FF7A00]/30 rounded-full blur-3xl -translate-y-12 translate-x-12" />
        <div className="absolute bottom-10 left-10 w-28 md:w-40 h-28 md:h-40 bg-blue-400/20 rounded-full blur-3xl translate-y-10 -translate-x-10" />

        {/* Image placeholder - replace with actual professional image */}
        <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden">
            <Image
            src="/landing/entrevista.png"
            fill
            alt="Professional tech team"
            className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B] via-[#00122B]/50 to-transparent" />

            {/* Floating metric cards */}
            <div className="absolute top-6 md:top-8 right-6 md:right-8 bg-[#FF7A00] text-white px-4 md:px-6 py-3 md:py-4 rounded-lg md:rounded-xl shadow-2xl shadow-[#FF7A00]/50 backdrop-blur-sm">
            <div className="text-2xl md:text-3xl font-bold">{rightCard.title}</div>
            <div className="text-[10px] md:text-xs opacity-90">{rightCard.subtitle}</div>
            </div>

            <div className="absolute bottom-16 md:bottom-24 left-6 md:left-8 bg-linear-to-br from-blue-400/90 to-cyan-400/90 text-white px-4 md:px-6 py-3 md:py-4 rounded-lg md:rounded-xl shadow-2xl">
            <div className="text-3xl md:text-4xl font-bold text-white">{rightCard.title}</div>
            <div className="text-xs md:text-sm opacity-90">{rightCard.subtitle}</div>
            </div>
        </div>
    </div>
  )
}
