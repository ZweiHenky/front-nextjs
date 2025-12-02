import { Button } from '@headlessui/react'
import React from 'react'

import { useTranslate } from '@/hooks/useTranslate';
import { esLanding } from '@/translate/es/landing';


interface LeftDescriptionProps {
    height: number | null;
}

const dictionaries = {
    es: esLanding
}

export const LeftDescription = ({ height }: LeftDescriptionProps) => {

    const {locale, getDictionary} = useTranslate(dictionaries);

    const {hero} = getDictionary(locale);

    return (
        <div className={`flex flex-col gap-3 md:gap-6  shrink-0 ${ height && height < 800 ? 'max-w-lg ': 'xl:max-w-3xl lg:max-w-xl md:max-w-md' }`}>
            <h2 
                className={`font-bold text-white leading-tight ${height && height < 800 ? 'text-4xl': 'sm:text-lg md:text-xl lg:text-6xl'}`}
            >
                {hero.title}
            </h2>

            <p className={` ${height && height < 800 ? 'text-lg': 'text-sm md:text-base lg:text-xl'} text-gray-300 leading-relaxed`}>
                {hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2">
                <Button className="bg-[#FF7A00] hover:bg-[#FF8C1A] text-white rounded-lg px-5 md:px-6 h-11 whitespace-nowrap text-sm font-semibold transition-all shadow-lg shadow-[#FF7A00]/30">
                    {hero.buttonFree}
                </Button>
                <Button
                    className="border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40 rounded-lg px-5 md:px-6 h-11 whitespace-nowrap text-sm font-semibold bg-transparent transition-all"
                >
                    {hero.buttonCall}
                </Button>
            </div>
        </div>
    )
}
