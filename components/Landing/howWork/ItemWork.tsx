import React from 'react'

interface ItemWorkProps {
    phase: {
        number: number;
        title: string;
        description: string;
        timeline: string;
        color: string;
        colorSecondary: string;
        iconPath: string;
    };
}

const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 0, 0';
}

export const ItemWork = ({phase}: ItemWorkProps) => {
    const colorRgb = hexToRgb(phase.color);

    return (
        <div 
            key={phase.number} 
            className="relative group h-full"
            style={{
                '--phase-color': phase.color,
                '--phase-rgb': colorRgb,
                '--phase-secondary': phase.colorSecondary,
            } as React.CSSProperties}
        >
        <div 
            className={`absolute inset-0 bg-linear-to-br from-[rgba(var(--phase-rgb),0.2)] ${phase.number === 5 ? 'to-cyan-400/20' : 'to-transparent'} rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity`}
        />
        <div 
            className={`relative bg-linear-to-br from-[#1A3A52]/80 to-[#0F2942]/90 backdrop-blur-sm border-2 border-[rgba(var(--phase-rgb),0.4)] hover:border-(--phase-color) rounded-xl p-4 transition-all duration-300 h-full flex flex-col`}
        >
            {/* Number badge */}
            <div 
            className={`absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-12 bg-linear-to-br from-(--phase-color) to-(--phase-secondary) rounded-full flex items-center justify-center border-4 border-[#00122B] shadow-lg shadow-[rgba(var(--phase-rgb),0.4)] group-hover:scale-110 transition-transform`}
            >
            <span className="text-white font-bold text-lg">{phase.number}</span>
            </div>

            <div className="pt-6 text-center flex flex-col h-full items-center">
            <div 
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[rgba(var(--phase-rgb),0.2)] border border-[rgba(var(--phase-rgb),0.5)] mb-3 group-hover:scale-110 transition-transform`}
            >
                <svg 
                className={`w-6 h-6 text-(--phase-color)`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={phase.iconPath}
                />
                </svg>
            </div>
            <h3 className="text-base font-bold text-white mb-2">{phase.title}</h3>
            <p className="text-xs text-gray-300 leading-relaxed mb-3 grow">
                {phase.description}
            </p>
            <div 
                className={`inline-block px-3 py-1 bg-[rgba(var(--phase-rgb),0.2)] border border-[rgba(var(--phase-rgb),0.4)] rounded-full mt-auto`}
            >
                <span 
                className={`text-xs text-(--phase-color) font-semibold`}
                >
                {phase.timeline}
                </span>
            </div>
            </div>
        </div>
        </div>
    );
}
