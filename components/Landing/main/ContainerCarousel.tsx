import React from 'react'
import InfiniteCarousel from './InfiniteCarousel'
import {  esLanding } from '@/translate/es/landing';
import { useTranslate } from '@/hooks/useTranslate';

const logos: number[] = [1, 2, 3, 4, 5, 6];

const dictionaries = {
    es: esLanding
}
export const ContainerCarousel = () => {

  const {locale, getDictionary} = useTranslate(dictionaries);

  const {hero} = getDictionary(locale);

  return (
    <div className=" px-6 md:px-16 lg:px-24 max-w-full mx-auto">
        <div className="mb-8 md:mb-12 flex flex-col lg:flex-row items-center gap-6 lg:gap-8 relative">
            <InfiniteCarousel items={logos} />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-[#00122B] to-transparent"></div>
            <div className="pointer-events-none absolute inset-y-0 right-82 w-1/4 bg-linear-to-l from-[#00122B] to-transparent"></div>

            <h3 className="hidden lg:block text-lg md:text-xl lg:text-2xl font-bold text-white lg:w-80 text-center lg:text-left shrink-0">
                {hero.titleCarousel}
        </h3>
        </div>
    </div>
  )
}
