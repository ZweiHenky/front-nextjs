'use client'

import { ContainerContact } from "@/components/Landing/contact/ContainerContact";
import { ContainerFaq } from "@/components/Landing/faq/ContainerFaq";
import { ContainerWork } from "@/components/Landing/howWork/ContainerWork";
import { ContainerCarousel } from "@/components/Landing/main/ContainerCarousel";
import { Header } from "@/components/Landing/main/Header";
import { LeftDescription } from "@/components/Landing/main/LeftDescription";
import { RightImages } from "@/components/Landing/main/RightImages";
import { ContainerParners } from "@/components/Landing/parners/ContainerParners";
import { ContainerPromise } from "@/components/Landing/promise/ContainerPromise";
import { CarouselProfiles } from "@/components/Landing/results/CarouselProfiles";
import { Information } from "@/components/Landing/results/Information";
import { ContainerCompare } from "@/components/Landing/tableCompare/ContainerCompare";
import { ContainerTecnologies } from "@/components/Landing/tecnologies/ContainerTecnologies";
import { ContainerChoose } from "@/components/Landing/whyAzka/ContainerChoose";
import { ImageRight } from "@/components/Landing/whyAzka/ImageRight";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";


export default function Home () {

  const [height, setHeight] = useState<number | null>(null);
  
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e:WheelEvent) => {
      e.preventDefault();

      const $container = container.querySelectorAll("section")

      const sections = [...$container] ;
      const current = Math.round(container.scrollTop / window.innerHeight);

      const next = e.deltaY > 0 ? current + 1 : current - 1;
      const clamped = Math.max(0, Math.min(next, sections.length - 1));

      container.scrollTo({
        top: clamped * window.innerHeight,
        behavior: "smooth",
      });
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    setHeight(window.innerHeight);
  }, []);

  return (

        <div ref={containerRef} id="scroll-container" className="h-screen overflow-y-scroll w-full snap-y bg-[#00122B] snap-mandatory scroll-smooth">
        
          <section className=" h-dvh snap-start">
            
            <Header/>

            <div className="h-[90dvh]">
             
              <main className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-8 md:py-16 max-w-full mx-auto gap-8 lg:gap-16 h-[75dvh]">
                
              <LeftDescription height={height} />

              <RightImages />

              </main>

              <ContainerCarousel />
            
            </div>

          </section>

          <section className=" h-dvh snap-start flex flex-col justify-evenly items-center">
            <div className={`w-[90%] mx-auto pt-6`}>
              <Information />
            </div>

            <CarouselProfiles/>
            
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            <ContainerParners height={height}/>
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            <ContainerCompare height={height}/>
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            <div className="w-[90%] mx-auto mt-24 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
              
              <ContainerChoose/>

              <ImageRight/>

            </div>
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            
            <ContainerPromise/> 
              
          </section>


          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            <ContainerWork />
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">
            <ContainerTecnologies/>
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">

            <div className="relative w-[90%] mx-auto">
              {/* Background effects with more colors */}
              <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0A1628]/80 to-[#00122B]" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-linear-to-r from-[#FF7A00]/20 to-orange-500/20 rounded-full blur-3xl" />
              <div className="absolute top-0 right-0 w-80 h-80 bg-linear-to-l from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl" />
              <div className="absolute bottom-1/2 left-1/3 w-64 h-64 bg-linear-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />

              {/* Main content */}
              <ContainerContact/>
            </div>
          </section>

          <section className="h-dvh snap-start flex flex-col justify-center items-center">

            <ContainerFaq />


            <div className="relative mt-12 w-[90%] mx-auto">
              <div className="py-8 gap-4 flex flex-col md:flex-row justify-between items-center">
                {/* Company Info */}
                <div className="w-full md:w-1/2">
                  <div className="inline-block mb-4 p-3 bg-[#0A1628] rounded-xl border border-[#FF7A00]/30">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#FF7A00]">Azkait</h3>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    Connecting companies with the best tech talent in LATAM through AI and human expertise.
                  </p>
                  <div className="flex items-center gap-4">
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-[#0A1628] border border-white/10 hover:border-[#FF7A00] flex items-center justify-center transition-all group"
                    >
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-[#FF7A00] transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-[#0A1628] border border-white/10 hover:border-[#FF7A00] flex items-center justify-center transition-all group"
                    >
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-[#FF7A00] transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="w-10 h-10 rounded-full bg-[#0A1628] border border-white/10 hover:border-[#FF7A00] flex items-center justify-center transition-all group"
                    >
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-[#FF7A00] transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="w-full md:w-1/2">
                  <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
                  <div className="space-y-4 flex flex-col md:flex-row justify-between lg:items-center w-full">
                    <div className="">
                      <p className="text-sm text-[#FF7A00] font-semibold mb-2">USA</p>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        3006 Fry Rd #200
                        Katy, TX 77449
                      </p>
                      <p className="text-sm text-gray-400 mt-2">(346) 322 4903</p>
                    </div>
                    <div className="">
                      <p className="text-sm text-[#FF7A00] font-semibold mb-2">Mexico</p>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        Lago Zurich 219 – Piso 12
                        Granada, Miguel Hidalgo
                        11529 – CDMX
                      </p>
                      <p className="text-sm text-gray-400 mt-2">55 4124 0052</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 py-2">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <p className="text-sm text-gray-500 text-center md:text-left">
                    © 2025 Azkait. All rights reserved.
                  </p>
                  <div className="flex items-center gap-2">
                    <Link href="#" className="text-xs text-gray-500 hover:text-[#FF7A00] transition-colors">
                      Terms
                    </Link>
                    <span className="text-gray-600">|</span>
                    <Link href="#" className="text-xs text-gray-500 hover:text-[#FF7A00] transition-colors">
                      Privacy
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </section>

      </div>

  );
}

