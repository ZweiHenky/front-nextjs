import React from 'react'
import { ItemResults } from './ItemResults';

interface ItemParnersProps {
    story: {
        company: string;
        sector: string;
        title: string;
        challenge: string;
        solution: string;
        results: string[];
    };
    index: number;
    height: number | null;
}

export const ItemParners = ({ story, index, height }: ItemParnersProps) => {
  return (
    <div key={index} className="w-full shrink-0 px-2 md:px-4 ">
        <div className={`relative group max-w-6xl mx-auto ${height && height < 800 ? "max-h-[500px]" : ""}`}>
        {/* Glow effect */}
        <div className=" absolute inset-0 bg-linear-to-r from-[#FF7A00]/20 via-blue-400/20 to-cyan-400/20 rounded-2xl md:rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Main card */}
        <div className=" relative bg-linear-to-br from-[#1A3A52]/90 via-[#0F2942]/95 to-[#162E45]/90 backdrop-blur-xl border border-blue-400/30 rounded-2xl md:rounded-3xl p-5 md:p-8 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-24 md:w-36 h-24 md:h-36 bg-[#FF7A00]/10 rounded-full blur-3xl -translate-y-12 translate-x-12" />
            <div className="absolute bottom-0 left-0 w-24 md:w-36 h-24 md:h-36 bg-blue-400/10 rounded-full blur-3xl translate-y-12 -translate-x-12" />

            <div className="relative z-10  flex flex-col gap-10 ">
            {/* Header with Logo Space */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-[#FF7A00]/20 border border-[#FF7A00]/50 rounded-full text-[#FF7A00] text-xs font-semibold mb-2">
                    {story.sector}
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mt-3">
                    {story.company}
                </h3>
                <p className="text-base md:text-lg text-gray-300 font-medium mt-3">{story.title}</p>
                </div>
                <div className="shrink-0 w-24 h-24 md:w-32 md:h-32 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <span className="text-white/40 text-xs font-medium">Logo</span>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                {/* Challenge & Solution */}
                <div className="space-y-4">
                <div>
                    <h4 className="text-[#FF7A00] font-bold text-xs md:text-lg mb-1.5 uppercase tracking-wider">
                    Challenge
                    </h4>
                    <p className="text-gray-300 text-xs md:text-base leading-relaxed">{story.challenge}</p>
                </div>
                <div className="mt-8">
                    <h4 className="text-blue-400 font-bold text-xs md:text-lg mb-1.5 uppercase tracking-wider">
                    Azkait Solution
                    </h4>
                    <p className="text-gray-300 text-xs md:text-base leading-relaxed">{story.solution}</p>
                </div>
                </div>

                {/* Results */}
                <div className="">
                <h4 className="text-cyan-400 font-bold text-xs md:text-lg mb-3 uppercase tracking-wider">
                    Results
                </h4>
                <ul className="space-y-2 flex flex-col gap-6">
                    {story.results.map((result, idx) => (
                        <ItemResults key={idx} result={result} idx={idx} />
                    ))}
                </ul>
                </div>
            </div>
            </div>
        </div>
        </div>
    </div>
  )
}
