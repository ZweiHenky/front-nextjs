'use client';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Candidate } from '../types/types';
import { CandidateProfileModal } from './CandidateProfileModal';
import { useState } from 'react';


export function CandidateCard({ 
  candidate, 
  isMobile = false 
}: { 
  candidate: Candidate;
  isMobile?: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: candidate.id,
    data: { type: 'candidate', candidate },
  });

  const [isOpen, setIsOpen] = useState(false);
  const onClose = () => setIsOpen(false);

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.95 : 1,
    zIndex: isDragging ? 1000 : 'auto',
    position: 'relative' as const,
    transition: 'none', // Eliminamos transiciones para mejor rendimiento
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onDoubleClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(true);
      }} 

      {...listeners}
      {...attributes}
      className={`
        bg-white text-black rounded-md shadow-sm hover:shadow-md cursor-grab
        ${isMobile ? 'p-2' : 'p-3'}
        ${isDragging ? 'ring-4 ring-blue-500 shadow-xl scale-[1.03]' : ''}
        border border-gray-200 hover:border-gray-300
        active:cursor-grabbing
        transform-gpu will-change-transform // Optimización para GPU
      `}
    >
      <div className="flex items-start gap-2"  >
        <div className="bg-slate-200 text-slate-700 rounded-full h-6 w-6 flex items-center justify-center text-xs flex-shrink-0">
          {candidate.full_name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate text-sm">{candidate.full_name}</p>
          <p className="text-xs text-gray-600 truncate">{candidate.title}</p>
          <p className="text-xs text-gray-500 mt-1">
            {candidate.years} años exp.
          </p>
        </div>
      </div>

        {
          isOpen && 
          <CandidateProfileModal
            candidateId={candidate.candidate_id} 
            isOpen={isOpen} 
            onClose={onClose}
          />
        }

    </div>
  );
}