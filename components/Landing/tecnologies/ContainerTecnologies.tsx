import { Marquee } from '@/components/ui/marquee'
import React from 'react'
import { ReviewCard } from './ReviewCard'
import { esLanding } from '@/translate/es/landing'
import { useTranslate } from '@/hooks/useTranslate'

const tecnologies = [
  { 
    name: "React", 
    category: "Frontend moderno",
    color: "from-cyan-400/20 to-blue-500/20", 
    icon: "⚛️" 
  },
  {
    name: "Node.js",
    category: "Backend escalable",
    color: "from-green-400/20 to-emerald-500/20",
    icon: "🟢",
  },
  { 
    name: "Python", 
    category: "Data & IA", 
    color: "from-blue-400/20 to-indigo-500/20", 
    icon: "🐍" },
  {
    name: "AWS",
    category: "Infraestructura cloud",
    color: "from-orange-400/20 to-amber-500/20",
    icon: "☁️",
  },
  {
    name: "Docker",
    category: "Containerización",
    color: "from-blue-500/20 to-cyan-500/20",
    icon: "🐳",
  },
  {
    name: "Java",
    category: "Corporativo y robusto",
    color: "from-red-400/20 to-orange-500/20",
    icon: "☕",
  },
  {
    name: "Angular",
    category: "Frontend enterprise",
    color: "from-red-500/20 to-pink-500/20",
    icon: "🅰️",
  },
  {
    name: "MongoDB",
    category: "Base de datos NoSQL",
    color: "from-green-500/20 to-lime-500/20",
    icon: "🍃",
  },
  { name: "TypeScript", category: "JS tipado", color: "from-blue-400/20 to-indigo-500/20", icon: "📘" },
  {
    name: "Kubernetes",
    category: "Orquestación",
    color: "from-blue-500/20 to-purple-500/20",
    icon: "☸️",
  },
  {
    name: "Vue.js",
    category: "Framework progresivo",
    color: "from-green-400/20 to-teal-500/20",
    icon: "💚",
  },
  { name: "PostgreSQL", category: "SQL avanzado", color: "from-blue-500/20 to-sky-500/20", icon: "🐘" },
  { name: "Go", category: "Rendimiento", color: "from-cyan-400/20 to-blue-400/20", icon: "🔵" },
  {
    name: "Flutter",
    category: "Mobile multiplataforma",
    color: "from-blue-400/20 to-cyan-400/20",
    icon: "📱",
  },
  {
    name: "Next.js",
    category: "SSR y performance",
    color: "from-gray-400/20 to-slate-500/20",
    icon: "▲",
  },
  {
    name: ".NET",
    category: "Enterprise Microsoft",
    color: "from-purple-400/20 to-violet-500/20",
    icon: "🔷",
  },
  {
    name: "TensorFlow",
    category: "Machine Learning",
    color: "from-orange-400/20 to-amber-500/20",
    icon: "🧠",
  },
  { name: "GraphQL", category: "API moderna", color: "from-pink-400/20 to-rose-500/20", icon: "🔗" },
  { name: "Redis", category: "Cache & memoria", color: "from-red-400/20 to-orange-500/20", icon: "🔴" },
  { name: "Terraform", category: "IaC", color: "from-purple-400/20 to-indigo-500/20", icon: "🏗️" },
  {
    name: "Svelte",
    category: "Framework reactivo",
    color: "from-orange-500/20 to-red-500/20",
    icon: "🔥",
  },
  {
    name: "Cypress",
    category: "Testing E2E",
    color: "from-green-400/20 to-emerald-500/20",
    icon: "🌲",
  },
  {
    name: "Kafka",
    category: "Streaming de datos",
    color: "from-gray-400/20 to-zinc-500/20",
    icon: "📊",
  },
  { name: "Laravel", category: "PHP framework", color: "from-red-500/20 to-orange-600/20", icon: "🎨" },

]

const directories = {
  es: esLanding
}

export const ContainerTecnologies = () => {

   const { locale, getDictionary } = useTranslate(directories)

   const { tecnologies: tecnologiesLocale } = getDictionary(locale)

  const { title, description } = tecnologiesLocale


    const itemsPerRow = Math.ceil(tecnologies.length / 3)

    const firstRow = tecnologies.slice(0, itemsPerRow)
    const secondRow = tecnologies.slice(itemsPerRow, itemsPerRow * 2)
    const thirdRow = tecnologies.slice(itemsPerRow * 2)

  return (
    <div className="w-[90%] mx-auto">
        <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
            {title}
        </h2>
        <p className="text-sm md:text-base text-gray-300 max-w-3xl mx-auto">
            {description}
        </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:30s]">
            {firstRow.map((tech) => (
            <ReviewCard key={tech.name} tech={tech} />
            ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:30s]">
            {secondRow.map((tech) => (
            <ReviewCard key={tech.name} tech={tech} />
            ))}
        </Marquee>
        <Marquee pauseOnHover className="[--duration:30s]">
            {thirdRow.map((tech) => (
            <ReviewCard key={tech.name} tech={tech} />
            ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-[#00122B] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-[#00122B] to-transparent"></div>

        </div>
    </div>
  )
}
