import React from 'react'

interface ItemResultsProps {
    result: string;
    idx: number;
}

export const ItemResults = ({ result, idx }: ItemResultsProps) => {
  return (
    <li key={idx} className="flex items-start gap-2 group/item">
        <div className="shrink-0 w-5 h-5 rounded-full bg-linear-to-br from-[#FF7A00] to-[#FF8C1A] flex items-center justify-center mt-0.5 group-hover/item:scale-110 transition-transform duration-300">
        <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
        >
            <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            d="M5 13l4 4L19 7"
            />
        </svg>
        </div>
        <span className="text-gray-200 text-xs md:text-base leading-relaxed flex-1">
        {result}
        </span>
    </li>
  )
}
