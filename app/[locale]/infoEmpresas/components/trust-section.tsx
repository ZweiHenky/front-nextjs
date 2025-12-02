"use client"

const logos = [
  "https://d25ltszcjeom5i.cloudfront.net/142306/wraiwpptuq/la_comer.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/xzvsnjybih/mahle.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/jxnkhsfdeh/indra.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/zmvmdajhuk/ibm.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/gelcdtlmuw/global_hitss.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/uhkmxlkwpk/broxel.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/mxuvuzfiyn/capgemini.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/fpwimhasew/afirme.png",
  "https://d25ltszcjeom5i.cloudfront.net/142306/cswtmsgamm/vexi_2.png",
]

export default function TrustSection() {
  return (
    <div className="relative z-20 w-full bg-[#020d23] py-12">
      <section className="bg-[#020d23] py-8 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            {/* Texto a la izquierda */}
            <div className="flex-shrink-0 z-10">
              <h3 className="text-white font-bold text-base md:text-lg whitespace-nowrap">Confían en nosotros:</h3>
            </div>

            {/* Carrusel de logos a la derecha */}
            <div className="flex-1 overflow-hidden relative">
              <div className="flex w-[200%] animate-scroll-left gap-12 items-center">
                {[...logos, ...logos].map((src, i) => (
                  <img
                    key={i}
                    src={src || "/placeholder.svg"}
                    alt={`logo-${i}`}
                    className="h-8 md:h-10 w-auto grayscale opacity-80 hover:opacity-100 transition-all duration-300 flex-shrink-0"
                  />
                ))}
              </div>

              {/* Fade effect en el borde izquierdo para ocultar logos detrás del texto */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#020d23] to-transparent pointer-events-none z-20"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
