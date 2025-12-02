import React from 'react'

interface TableCheckmarkProps {
  checked: boolean;
}

export const TableCheckmark = ({ checked }: TableCheckmarkProps) => {
  return (
    <p className={`${checked ? 'text-green-400' : 'text-red-400'} text-xl`}>
      {checked ? '✓' : '✗'}
    </p>
  )
}
