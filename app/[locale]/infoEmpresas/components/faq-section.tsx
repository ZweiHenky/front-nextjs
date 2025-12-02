"use client"
import { ChevronDown, HelpCircle } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "¿Qué tipo de talento pueden ayudarme a contratar?",
    answer:
      "Nos especializamos en desarrolladores full-stack, frontend, backend, mobile, DevOps, QA, arquitectos de software, tech leads y CTOs. Cubrimos todas las tecnologías principales: React, Node.js, Python, Java, .NET, AWS, Docker, Kubernetes y más. Nuestro talento está validado técnicamente y tiene experiencia comprobada en proyectos reales.",
  },
  {
    question: "¿En qué países está disponible el servicio de Azkait?",
    answer:
      "Operamos en toda Latinoamérica con especial foco en México, Colombia, Argentina, Chile, Perú, Brasil y Costa Rica. Nuestros desarrolladores pueden trabajar de forma remota para empresas de cualquier parte del mundo, con horarios compatibles y excelente nivel de inglés cuando se requiere.",
  },
  {
    question: "¿Cuánto tiempo tarda el proceso de reclutamiento?",
    answer:
      "Nuestro compromiso es entregar una terna de candidatos pre-seleccionados en menos de 72 horas. El proceso completo desde la publicación de la vacante hasta la contratación suele tomar entre 1-2 semanas, dependiendo de la complejidad del rol y tus tiempos de entrevista.",
  },
  {
    question: "¿Puedo probar la plataforma antes de contratar un plan?",
    answer:
      "Sí, ofrecemos una consulta gratuita donde analizamos tu necesidad específica y te mostramos cómo funciona nuestra plataforma. También puedes publicar tu primera vacante sin costo inicial y solo pagas cuando decides avanzar con algún candidato de nuestra terna.",
  },
  {
    question: "¿Qué pasa si no me convence ningún candidato?",
    answer:
      "Todos nuestros planes incluyen garantía de reposición. Si ningún candidato de la terna inicial cumple tus expectativas, generamos una nueva selección sin costo adicional. Nuestro objetivo es que encuentres el talento perfecto para tu equipo.",
  },
  {
    question: "¿Cuál es la diferencia entre los planes Starter, Pro y Growth?",
    answer:
      "Starter es ideal para 1 vacante con matching básico. Pro permite hasta 5 vacantes simultáneas con dashboard en tiempo real y asesoría personalizada. Growth es para empresas con alto volumen, incluye vacantes ilimitadas, equipos dedicados e integración con tus procesos internos.",
  },
  {
    question: "¿Azkait también se encarga del payroll y compliance?",
    answer:
      "Nos enfocamos en el reclutamiento y matching de talento. Para payroll y compliance, trabajamos con partners especializados que pueden manejar la contratación legal, beneficios y cumplimiento normativo en cada país, facilitando todo el proceso de contratación internacional.",
  },
  {
    question: "¿Cómo funciona el sistema de matching con IA?",
    answer:
      "Nuestra IA analiza múltiples variables: skills técnicos, experiencia previa, proyectos similares, compatibilidad cultural, disponibilidad horaria y expectativas salariales. Esto nos permite hacer un matching más preciso que los métodos tradicionales, aumentando significativamente la tasa de éxito en las contrataciones.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="relative bg-[#020d23] py-20 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-[#FF6B00]/4 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-cyan-400/3 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-purple-500/2 rounded-full blur-2xl"></div>
      </div>

      {/* Subtle constellation pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-32 right-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
        <div className="absolute bottom-40 left-1/5 w-1 h-1 bg-orange-400 rounded-full"></div>
        <div className="absolute bottom-24 right-1/4 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
        <div className="absolute top-1/3 right-1/5 w-1 h-1 bg-cyan-400 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Preguntas{" "}
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
                Frecuentes
              </span>
            </h2>
          </div>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Resolvemos las dudas más comunes sobre nuestro proceso de reclutamiento tech
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group bg-white/[0.05] backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <h3 className="text-white text-base lg:text-lg font-semibold leading-relaxed pr-4">{faq.question}</h3>
                <div
                  className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-lg flex items-center justify-center transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown className="w-4 h-4 text-white" />
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-slate-300 text-sm lg:text-base leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>

              {/* Subtle glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/5 via-cyan-400/3 to-[#FF6B00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
