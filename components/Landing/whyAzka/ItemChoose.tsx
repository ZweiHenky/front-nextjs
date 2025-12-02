import React from 'react'

interface ItemChooseProps {
    index: number;
    activePoint: number;
    setActivePoint: (index: number) => void;
    point: {
        title: string;
        description: string;
    };
}

export const ItemChoose = ({ index, activePoint, setActivePoint, point }: ItemChooseProps) => {
  return (
    <button
        key={index}
        onClick={() => setActivePoint(index)}
        className={`w-full text-left flex items-start gap-3 p-3 md:p-4 rounded-xl transition-all duration-500 ${
        activePoint === index
            ? "bg-linear-to-r from-[#FF7A00]/20 to-transparent border-l-4 border-[#FF7A00]"
            : "hover:bg-white/5"
        }`}
    >
        <div
        className={`shrink-0 w-2 h-2 mt-1.5 md:mt-2 rounded-full transition-all duration-500 ${
            activePoint === index ? "bg-[#FF7A00] scale-150" : "bg-gray-500"
        }`}
        />
        <div className="flex-1">
        <h3
            className={`text-sm md:text-base font-bold mb-1 transition-colors duration-300 ${
            activePoint === index ? "text-[#FF7A00]" : "text-white"
            }`}
        >
            {point.title}
        </h3>
        <div
            className={`overflow-hidden transition-all duration-500 ${
            activePoint === index ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
            }`}
        >
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{point.description}</p>
        </div>
        </div>
    </button>
  )
}
