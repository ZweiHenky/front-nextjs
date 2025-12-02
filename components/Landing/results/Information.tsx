
import { esLanding } from '@/translate/es/landing';
import React from 'react';
import { useTranslate } from '@/hooks/useTranslate';

const dictionaries = {
    es: esLanding
}
export const Information = () => {

  const { locale, getDictionary } = useTranslate(dictionaries);

  const {results} = getDictionary(locale);

  return (
    <>
      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-center text-white mb-2">
        {results.title}
      </h3>
      <p className="text-center text-gray-400 mb-6 md:mb-8 max-w-2xl mx-auto text-sm md:text-base">
        {results.description}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5">
        
        {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        results.data.map((kpi: any) => (
          <div key={kpi.id} className="relative group h-full">
            <div className={`absolute inset-0 bg-linear-to-r ${kpi.gradientFrom} ${kpi.gradientTo} rounded-2xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="relative h-full bg-linear-to-br from-[#1A3A52]/80 via-[#0F2942]/90 to-[#162E45]/80 backdrop-blur-xl border border-blue-400/40 rounded-2xl p-4 md:p-5 hover:border-[#FF7A00] hover:shadow-2xl hover:shadow-[#FF7A00]/20 transition-all duration-500 overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 ${kpi.topGlow} rounded-full blur-3xl -translate-y-12 translate-x-12`} />
              <div className={`absolute bottom-0 left-0 w-20 h-20 ${kpi.bottomGlow} rounded-full blur-3xl translate-y-10 -translate-x-10`} />
              <div className="relative z-10">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF7A00]/20 border border-[#FF7A00]/50 mb-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-xl">{kpi.emoji}</span>
                    </div>
                    <p className="text-3xl md:text-4xl font-bold bg-linear-to-r from-[#FF7A00] to-[#FFAA55] bg-clip-text text-transparent mb-2">
                      {kpi.metric}
                    </p>
                  </div>
                  <h4 className="text-base md:text-lg font-bold text-white mb-2">{kpi.title}</h4>
                </div>
                
                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                  {kpi.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
