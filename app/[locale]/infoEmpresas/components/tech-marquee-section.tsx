"use client"
import { cn } from "@/lib/utils"
import Marquee from "./ui/marquee"
const technologies = [
  {
    name: "React",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    body: "Frontend moderno",
    color: "from-blue-400 to-cyan-400",
  },
  {
    name: "Node.js",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    body: "Backend escalable",
    color: "from-green-400 to-emerald-400",
  },
  {
    name: "Python",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    body: "Automatización y AI",
    color: "from-yellow-400 to-blue-500",
  },
  {
    name: "Java",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    body: "Corporativo y robusto",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "AWS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    body: "Infraestructura cloud",
    color: "from-orange-400 to-yellow-400",
  },
  {
    name: "Docker",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    body: "Contenerización",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Kubernetes",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    body: "Orquestación",
    color: "from-blue-600 to-purple-600",
  },
  {
    name: "TypeScript",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    body: "JS tipado y seguro",
    color: "from-blue-500 to-blue-700",
  },
  {
    name: "Go",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    body: "Rendimiento y microservicios",
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Next.js",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    body: "SSR y performance",
    color: "from-gray-700 to-gray-900",
  },
]

const firstRow = technologies.slice(0, Math.ceil(technologies.length / 2))
const secondRow = technologies.slice(Math.ceil(technologies.length / 2))

const TechCard = ({
  img,
  name,
  body,
  color,
}: {
  img: string
  name: string
  body: string
  color: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-32 w-56 cursor-pointer overflow-hidden rounded-2xl border p-6 mx-2",
        "border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/20",
        "transition-all duration-300 hover:scale-105 group",
      )}
    >
      {/* Glow effect on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl blur-xl`}
      ></div>

      <div className="relative z-10">
        <div className="flex flex-row items-center gap-3 mb-3">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} p-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
          >
            <img className="w-6 h-6 filter brightness-0 invert" src={img || "/placeholder.svg"} alt={name} />
          </div>
          <figcaption className="text-white font-bold text-lg group-hover:text-[#FF6B00] transition-colors duration-300">
            {name}
          </figcaption>
        </div>
        <blockquote className="text-blue-200 text-sm leading-relaxed">{body}</blockquote>
      </div>

      {/* Subtle border animation */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm`}
      ></div>
    </figure>
  )
}

export default function TechMarqueeSection() {
  return (
    <section className="relative bg-[#020d23] py-20 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF9900]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Tecnologías más{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
              solicitadas
            </span>
          </h2>
          <p className="text-blue-200 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Conectamos con desarrolladores expertos en las tecnologías que tu empresa necesita
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          {/* First Row */}
          <Marquee pauseOnHover className="[--duration:25s] mb-4">
            {firstRow.map((tech, i) => (
              <TechCard key={i} {...tech} />
            ))}
          </Marquee>

          {/* Second Row */}
          <Marquee reverse pauseOnHover className="[--duration:25s]">
            {secondRow.map((tech, i) => (
              <TechCard key={i} {...tech} />
            ))}
          </Marquee>

          {/* Gradient Overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#020d23] to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#020d23] to-transparent z-10"></div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-blue-200 text-lg mb-6">¿No encuentras la tecnología que buscas?</p>
          <button className="border-2 border-[#FF6B00] text-[#FF6B00] font-semibold px-8 py-3 rounded-full hover:bg-[#FF6B00] hover:text-white transition-all duration-300">
            Ver todas las tecnologías
          </button>
        </div>
      </div>
    </section>
  )
}
