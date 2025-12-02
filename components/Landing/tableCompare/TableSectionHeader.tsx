import React from 'react'

interface TableSectionHeaderProps {
  title: string;
  color: 'orange' | 'cyan' | 'purple';
}

export const TableSectionHeader = ({ title, color }: TableSectionHeaderProps) => {
  const colorClasses = {
    orange: 'bg-linear-to-r from-orange-500/10 to-transparent border-orange-500/30 text-orange-400',
    cyan: 'bg-linear-to-r from-cyan-400/10 to-transparent border-cyan-400/30 text-cyan-400',
    purple: 'bg-linear-to-r from-purple-400/10 to-transparent border-purple-400/30 text-purple-400'
  }

  return (
    <div className={`${colorClasses[color]} px-4 py-2 border-b`}>
      <p className="font-bold text-xs md:text-sm uppercase tracking-wider">{title}</p>
    </div>
  )
}
