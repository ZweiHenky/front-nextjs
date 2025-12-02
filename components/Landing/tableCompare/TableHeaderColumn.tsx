import React from 'react'

interface TableHeaderColumnProps {
  title: string;
  subtitle?: string;
  isHighlighted?: boolean;
}

export const TableHeaderColumn = ({ title, subtitle, isHighlighted = false }: TableHeaderColumnProps) => {
  if (isHighlighted) {
    return (
      <div className="p-2 md:p-4 text-center border-l border-blue-400/20 ">
        <div className="inline-block bg-linear-to-r from-orange-500 to-orange-400 text-white px-4 py-2 rounded-full text-sm md:text-base font-bold mb-2">
          ⭐ {title}
        </div>
      </div>
    )
  }

  return (
    <div className="p-2 md:p-4 text-center border-l border-blue-400/20 flex items-center">
      <div className="w-full">
        <p className="text-white font-semibold text-sm md:text-base mb-1">{title}</p>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
    </div>
  )
}
