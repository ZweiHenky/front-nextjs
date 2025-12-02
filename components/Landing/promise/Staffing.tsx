import { Button } from '@/components/ui/button'
import React from 'react'

interface StaffingProps {
    title: string;
    description: string;
    subtitle: string;
    textSub: string;
    includesTitle: string;
    includes: string[];
    button: string;
}

export const Staffing = ({
    title,
    description,
    subtitle,
    textSub,
    includesTitle,
    includes,
    button
}: StaffingProps) => {
  return (
     <div className="relative group">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-linear-to-br from-cyan-400/30 via-blue-500/20 to-[#FF7A00]/20 rounded-2xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative h-full bg-linear-to-br from-[#1A3A52]/90 via-[#0F2942]/95 to-[#162E45]/90 backdrop-blur-xl border-2 border-blue-400/40 group-hover:border-cyan-400/80 rounded-2xl p-5 md:p-6 overflow-hidden transition-all duration-500 shadow-2xl">
        {/* Decorative corner lights */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 h-full flex flex-col">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-linear-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-400/50 mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
            <svg
                className="w-5 h-5 md:w-6 md:h-6 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
            </svg>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 bg-linear-to-r from-white to-gray-300 bg-clip-text ">
            {title}
            </h3>

            <p className="text-sm md:text-base text-gray-300 mb-4 leading-relaxed">
            {description}
            </p>

            <div className="mb-4 p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <p className="text-xs md:text-sm text-cyan-400 font-semibold mb-1">{subtitle}</p>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                {textSub}
            </p>
            </div>

            <div className="mb-4 md:mb-6 flex-1">
            <p className="text-xs md:text-sm text-blue-400 font-semibold mb-2 uppercase tracking-wide">
                {includesTitle}
            </p>
            <ul className="space-y-1.5 md:space-y-2">
                {includes.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 group/item">
                    <div className="shrink-0 w-4 h-4 rounded-lg bg-linear-to-br from-cyan-400 to-blue-500 flex items-center justify-center mt-0.5 shadow-md shadow-cyan-400/40 group-hover/item:scale-110 transition-transform">
                    <svg
                        className="w-2.5 h-2.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    </div>
                    <span className="text-xs md:text-sm text-gray-200 leading-relaxed">{item}</span>
                </li>
                ))}
            </ul>
            </div>

            <Button className="w-full bg-linear-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white rounded-lg py-4 md:py-5 text-sm md:text-base font-bold transition-all shadow-lg shadow-cyan-400/40 hover:scale-105 group/btn">
            {button}
            <svg
                className="w-4 h-4 md:w-5 md:h-5 ml-2 group-hover/btn:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            </Button>
        </div>
        </div>
    </div>
  )
}
