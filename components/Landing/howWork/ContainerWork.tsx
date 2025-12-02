import React from 'react'
import { ItemWork } from './ItemWork';
import { esLanding } from '@/translate/es/landing';
import { useTranslate } from '@/hooks/useTranslate';

const directories = {
  es: esLanding
}

export const ContainerWork = () => {

  const { locale, getDictionary } = useTranslate(directories)

  const { howWork } = getDictionary(locale)

  const { title, description, pashes, closingStatement } = howWork

  return (
    <>
        <div className="text-center mb-6 md:mb-8 ">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">{title}</h2>
            <p className="text-sm md:text-base text-gray-300 max-w-3xl mx-auto">
              {description}
            </p>
          </div>

          {/* Timeline container */}
          <div className="relative w-[90%] mx-auto">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-[60px] left-0 right-0 h-1 bg-linear-to-r from-[#FF7A00] via-blue-400 to-cyan-400" />

            {/* Steps grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 lg:gap-4">
              {pashes.map((phase) => (
                <ItemWork key={phase.number} phase={phase} />
              ))}
            </div>

            {/* Closing statement */}
            <div className="text-center mt-8 md:mt-10">
              <div className="inline-block px-6 py-3 bg-linear-to-r from-[#FF7A00]/20 via-blue-400/20 to-cyan-400/20 backdrop-blur-sm border border-[#FF7A00]/20 rounded-full">
                <p className="text-sm md:text-base text-white font-semibold">
                  {closingStatement}
                </p>
              </div>
            </div>
          </div>
    </>
  )
}
