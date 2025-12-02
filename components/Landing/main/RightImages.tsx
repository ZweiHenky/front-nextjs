import { useTranslate } from '@/hooks/useTranslate'
import { esLanding } from '@/translate/es/landing'
import Image from 'next/image'
import React, { useState } from 'react'

const dictionaries = {
    es: esLanding
}

export const RightImages = () => {

    const [hoveredCard, setHoveredCard] = useState<number | null>(null)

    const {locale, getDictionary} = useTranslate(dictionaries);

    const {hero} = getDictionary(locale);

  return (
        
    <div className="relative w-full lg:flex-1">
        {/* Mobile: Vertical Stack */}
        <div className="flex flex-col gap-4 lg:hidden">
            {/* Card 1 - Plataforma Azkait */}
            <div
            className="relative overflow-hidden rounded-2xl h-64 w-full"
            onClick={() => setHoveredCard(hoveredCard === 0 ? null : 0)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <p className="text-2xl font-bold mb-2">{hero.cards[0].title}</p>
                <p className="text-sm opacity-90 leading-relaxed">
                {hero.cards[0].subtitle}
                </p>
            </div>
            </div>

            {/* Card 2 - Hiring asistido */}
            <div
            className="relative overflow-hidden rounded-2xl h-64 w-full"
            onClick={() => setHoveredCard(hoveredCard === 1 ? null : 1)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <p className="text-2xl font-bold mb-2">{hero.cards[1].title}</p>
                <p className="text-sm opacity-90 leading-relaxed">
                {hero.cards[1].subtitle}
                </p>
            </div>
            </div>

            {/* Card 3 - Staffing */}
            <div
            className="relative overflow-hidden rounded-2xl h-64 w-full"
            onClick={() => setHoveredCard(hoveredCard === 2 ? null : 2)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <p className="text-2xl font-bold mb-2">{hero.cards[2].title}</p>
                <p className="text-sm opacity-90 leading-relaxed">
                {hero.cards[2].subtitle}
                </p>
            </div>
            </div>
        </div>

        {/* Desktop: Horizontal Interactive Cards */}
        <div className="hidden lg:flex items-center gap-2 md:gap-3 h-[50dvh] justify-end">
            {/* Main Card - Plataforma Azkait */}
            <div
            className={`relative overflow-hidden rounded-3xl transition-all duration-700 ease-in-out h-full z-20 shrink-0 ${
                hoveredCard === 0 ? "w-[380px]" : hoveredCard !== null ? "w-[110px]" : "w-[330px]"
            }`}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />
            <div
                className={`absolute inset-0 p-6 flex flex-col justify-end text-white transition-opacity duration-700 ${
                hoveredCard !== null && hoveredCard !== 0 ? "opacity-0" : "opacity-100"
                }`}
            >
                <p className="text-2xl font-bold mb-2">{hero.cards[0].title}</p>
                <p className="text-base opacity-90 leading-relaxed">
                {hero.cards[0].subtitle}
                </p>
            </div>
            {/* Collapsed state - vertical text */}
            <div
                className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-center items-end h-full pb-6 transition-opacity duration-700 ${
                hoveredCard == null || hoveredCard === 0 ? "opacity-0" : "opacity-100"
                }`}
            >
                <p className="text-xl font-bold text-white whitespace-nowrap origin-center rotate-180 [writing-mode:vertical-rl]">
                {hero.cards[0].title}
                </p>
            </div>
            </div>

            {/* Second Card - Hiring asistido */}
            <div
            className={`relative overflow-hidden rounded-3xl transition-all duration-700 ease-in-out h-full z-10 shrink-0 ${
                hoveredCard === 1 ? "w-[380px] z-30" : hoveredCard !== null ? "w-[90px]" : "w-[130px]"
            }`}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />

            {/* Expanded state - horizontal text */}
            <div
                className={`absolute inset-0 p-6 flex flex-col justify-end text-white transition-opacity duration-700 ${
                hoveredCard === 1 ? "opacity-100" : "opacity-0"
                }`}
            >
                <p className="text-2xl font-bold mb-2">{hero.cards[1].title}</p>
                <p className="text-base opacity-90 leading-relaxed">
                {hero.cards[1].subtitle}
                </p>
            </div>

            {/* Collapsed state - vertical text */}
            <div
                className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-center items-end h-full pb-6 transition-opacity duration-700 ${
                hoveredCard === 1 ? "opacity-0" : "opacity-100"
                }`}
            >
                <p className="text-xl font-bold text-white whitespace-nowrap origin-center rotate-180 [writing-mode:vertical-rl]">
                {hero.cards[1].title}
                </p>
            </div>
            </div>

            {/* Third Card - Staffing & Equipos dedicados */}
            <div
            className={`relative overflow-hidden rounded-3xl transition-all duration-700 ease-in-out h-full z-10 shrink-0 ${
                hoveredCard === 2 ? "w-[380px] z-30" : hoveredCard !== null ? "w-[90px]" : "w-[130px]"
            }`}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
            >
            <Image
                src="/landing/entrevista.png"
                fill
                alt="sas"
                className="object-cover"
                />

            <div className="absolute inset-0 bg-linear-to-t from-[#00122B]/90 via-blue-900/30 to-transparent" />

            {/* Expanded state - horizontal text */}
            <div
                className={`absolute inset-0 p-6 flex flex-col justify-end text-white transition-opacity duration-700 ${
                hoveredCard === 2 ? "opacity-100" : "opacity-0"
                }`}
            >
                <p className="text-2xl font-bold mb-2">{hero.cards[2].title}</p>
                <p className="text-base opacity-90 leading-relaxed">
                {hero.cards[2].subtitle}
                </p>
            </div>

            {/* Collapsed state - vertical text */}
            <div
                className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-center items-end h-full pb-6 transition-opacity duration-700 ${
                hoveredCard === 2 ? "opacity-0" : "opacity-100"
                }`}
            >
                <p className="text-xl font-bold text-white whitespace-nowrap origin-center rotate-180 [writing-mode:vertical-rl]">
                {hero.cards[2].title}
                </p>
            </div>
            </div>
        </div>
        </div>
  )
}
