import React, { useState } from 'react'
import { ItemChoose } from './ItemChoose'
import { useTranslate } from '@/hooks/useTranslate';
import { esLanding } from '@/translate/es/landing';

const dictionaries = {
    es: esLanding
}

export const ContainerChoose = () => {

    const [activePoint, setActivePoint] = useState<number>(0)

    const {locale, getDictionary} = useTranslate(dictionaries)

    const { whyAzka } = getDictionary(locale)

    const { companyChoose, title, description } = whyAzka

  return (
    <div className="space-y-4 md:space-y-6">
        <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
            {title}
            </h2>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
            {description}
            </p>
        </div>

        <div className="space-y-3">
            {companyChoose.map((point, index) => (
                <ItemChoose key={index} point={point} index={index} activePoint={activePoint} setActivePoint={setActivePoint} />
            ))}
        </div>

        <div className="flex gap-2 justify-center lg:justify-start pt-2">
            {[0, 1, 2, 3].map((index) => (
            <button
                key={index}
                onClick={() => setActivePoint(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activePoint === index ? "bg-[#FF7A00] w-8" : "bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to point ${index + 1}`}
            />
            ))}
        </div>
        </div>
  )
}
