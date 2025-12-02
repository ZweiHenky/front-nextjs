import React from 'react'
import { AssistHiring } from './AssistHiring'
import { Staffing } from './Staffing'
import { esLanding } from '@/translate/es/landing'
import { useTranslate } from '@/hooks/useTranslate'

const directories = {
    es: esLanding
}

export const ContainerPromise = () => {
    const { locale, getDictionary } = useTranslate(directories)
    const { promise } = getDictionary(locale)

    const {title, description, staffing, assistHiring} = promise

  return (
    <>
        <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                {title}
            </h2>
            <p className="text-base md:text-lg text-gray-300">{description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">

          <Staffing {...staffing} />
          <AssistHiring {...assistHiring} />

        </div>
    </>
  )
}
