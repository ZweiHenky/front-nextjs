import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { ItemParners } from './ItemParners'
import { esLanding } from '@/translate/es/landing'
import { useTranslate } from '@/hooks/useTranslate'


interface ContainerParnersProps {
    height: number | null
}

const directories = {
  es: esLanding
}

export const ContainerParners = ({ height }: ContainerParnersProps) => {

    const { locale, getDictionary} = useTranslate(directories)

    const {parners} = getDictionary(locale)

    const {successStories} = parners

    const [currentStory, setCurrentStory] = useState<number>(0)

    const nextStory = () => {
        setCurrentStory((prev) => (prev + 1) % successStories.length)
    }

    const prevStory = () => {
        setCurrentStory((prev) => (prev - 1 + successStories.length) % successStories.length)
    }

  return (
    <>
        <div className={`text-center w-[90%] mx-auto ${height && height < 800 ? "" : "mb-6 md:mb-8"}`}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                What We Achieve with Our Partners
            </h2>
            <p className="text-gray-300 text-xs md:text-xl max-w-2xl mx-auto">
                Real cases of companies that transformed their tech hiring with Azkait
            </p>
        </div>

        <div className="relative w-[90%] mx-auto ">
            {/* Navigation Arrows */}
            <button
            onClick={prevStory}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 bg-[#FF7A00] hover:bg-[#FF8C1A] text-white p-2 md:p-3 rounded-full shadow-2xl shadow-[#FF7A00]/30 transition-all duration-300 hover:scale-110 group"
            aria-label="Previous story"
            >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
            </button>

            <button
            onClick={nextStory}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 bg-[#FF7A00] hover:bg-[#FF8C1A] text-white p-2 md:p-3 rounded-full shadow-2xl shadow-[#FF7A00]/30 transition-all duration-300 hover:scale-110 group"
            aria-label="Next story"
            >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Story Card */}
            <div className="relative overflow-hidden ">
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentStory * 100}%)` }}
            >
                {successStories.map((story, index) => (
                    <ItemParners key={index} story={story} index={index} height={height} />
                ))}
            </div>
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center gap-2 mt-6">
            {successStories.map((_, index) => (
                <button
                key={index}
                onClick={() => setCurrentStory(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentStory === index ? "w-10 bg-[#FF7A00]" : "w-1.5 bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to story ${index + 1}`}
                />
            ))}
            </div>
        </div>
    </>
  )
}
