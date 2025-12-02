import React from 'react'

interface TableRowProps {
  label: string;
  azkaitValue: string | React.ReactNode;
  traditionalValue: string | React.ReactNode;
  freelancerValue: string | React.ReactNode;
  isLastInSection?: boolean;
}

export const TableRow = ({ 
  label, 
  azkaitValue, 
  traditionalValue, 
  freelancerValue,
  isLastInSection = false 
}: TableRowProps) => {
  return (
    <div className={`grid grid-cols-4 ${!isLastInSection ? 'border-b border-blue-400/10' : ''} hover:bg-blue-500/5 transition-colors`}>
      <div className="p-4 text-gray-300 text-sm">{label}</div>
      <div className="p-4 border-l border-blue-400/20 text-center">
        {typeof azkaitValue === 'string' ? <p className="text-white font-bold text-sm md:text-base">{azkaitValue}</p> : azkaitValue}
      </div>
      <div className="p-4 border-l border-blue-400/20 text-center">
        {typeof traditionalValue === 'string' ? <p className="text-gray-400 text-sm">{traditionalValue}</p> : traditionalValue}
      </div>
      <div className="p-4 border-l border-blue-400/20 text-center">
        {typeof freelancerValue === 'string' ? <p className="text-gray-500 text-sm">{freelancerValue}</p> : freelancerValue}
      </div>
    </div>
  )
}
