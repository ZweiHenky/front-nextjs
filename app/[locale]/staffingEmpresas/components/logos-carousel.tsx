"use client"

import Image from "next/image"

const logos = [
  { name: "Afirme", src: "/landing/afirme.png" },
  { name: "Broxel", src: "/landing/broxel.png" },
  { name: "Capgemini", src: "/landing/capgemini.png" },
  { name: "DXD", src: "/landing/dxd.png" },
  { name: "Global Hitss", src: "/landing/globalhitss.png" },
  { name: "HP", src: "/landing/hp.png" },
  { name: "IBM", src: "/landing/ibm.png" },
  { name: "Indra", src: "/landing/indra.png" },
  { name: "La Comer", src: "/landing/lacomer.png" },
  { name: "Mahle", src: "/landing/mahle.png" },
  { name: "NTT Data", src: "/landing/nttdata.png" },
  { name: "Qualitas", src: "/landing/qualitas.png" },
  { name: "Softek", src: "/landing/softek.png" },
  { name: "Tata", src: "/landing/tata.png" },
  { name: "Tsoft", src: "/landing/tsoft.png" },
  { name: "Vexi", src: "/landing/vexi.png" },
];


export default function LogosCarousel() {
  return (
    <section className="w-full py-16 md:py-20 bg-[#0A0F1C] overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-semibold text-white">Empresas que confían en nosotros</h3>
        </div>

        {/* Carrusel */}
        <div className="relative">
          <div className="flex animate-scroll">
            {/* Primera serie de logos */}
            {logos.map((logo, index) => (
              <div key={`first-${index}`} className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center">
                <Image
                  src={logo.src || "/placeholder.svg"}
                  alt={`Logo de ${logo.name}`}
                  width={120}
                  height={40}
                  className="h-8 md:h-10 w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
            {/* Segunda serie de logos para loop continuo */}
            {logos.map((logo, index) => (
              <div key={`second-${index}`} className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center">
                <Image
                  src={logo.src || "/placeholder.svg"}
                  alt={`Logo de ${logo.name}`}
                  width={120}
                  height={40}
                  className="h-8 md:h-10 w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
            {/* Tercera serie para asegurar continuidad */}
            {logos.map((logo, index) => (
              <div key={`third-${index}`} className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center">
                <Image
                  src={logo.src || "/placeholder.svg"}
                  alt={`Logo de ${logo.name}`}
                  width={120}
                  height={40}
                  className="h-8 md:h-10 w-auto object-contain filter grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
