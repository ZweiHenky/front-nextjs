import { ChevronDown } from 'lucide-react'
import React, { useState } from 'react'

const questions = [
  {
    question: "What type of profiles can I find on Azkait?",
    answer:
      "We have specialized and validated tech talent in development, data, QA, product, design, infrastructure, and more. Our professionals have experience in international projects and proven technical expertise, with or without advanced English depending on the profile you need.",
  },
  {
    question: "Can I try Azkait before hiring a service?",
    answer:
      "Yes. You can create a free job posting, explore the profiles our AI recommends based on your stack and requirements, and experience the complete workflow at no cost or commitment.",
  },
  {
    question: "Where do you find validated talent?",
    answer:
      "We operate throughout Latin America, with a special focus on Mexico, Colombia, Argentina, Chile, Peru, Brazil, and Costa Rica. Our candidates can work remotely, hybrid, or onsite, adapting to your time zone and operational needs.",
  },
  {
    question: "What's the difference between Assisted Hiring and Staffing & Dedicated Teams?",
    answer:
      "Assisted Hiring: We deliver validated profiles and support the entire recruitment process until hiring. Staffing & Dedicated Teams: In addition to recruiting, we manage payroll, contracts, and legal compliance so your team operates seamlessly.",
  },
  {
    question: "Does Azkait also handle payroll and compliance?",
    answer:
      "Yes. In the Staffing & Dedicated Teams service, we take care of international payroll, contracts, and legal coverage across all of LATAM, ensuring compliance and operational security for your company.",
  },
]


export const ContainerFaq = () => {

    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  return (
    <>
        <div className="text-center mb-8 md:mb-12 w-[90%] mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="w-[60%] mx-auto space-y-4 ">
            {questions.map((faq, index) => {
            const isOpen = openFaqIndex === index
            return (
                <div key={index} className="relative group" onClick={() => setOpenFaqIndex(isOpen ? null : index)}>
                <div className="absolute inset-0 bg-linear-to-r from-[#FF7A00]/10 to-blue-400/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-linear-to-br from-[#1A3A52]/80 to-[#0F2942]/90 backdrop-blur-sm border border-blue-400/30 group-hover:border-[#FF7A00]/60 rounded-xl p-3 md:p-4 transition-all duration-300 cursor-pointer">
                    <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#FF7A00] transition-colors flex-1">
                        {faq.question}
                    </h3>
                    <div
                        className={`shrink-0 w-8 h-8 rounded-full bg-[#FF7A00]/20 border border-[#FF7A00]/50 flex items-center justify-center transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                        }`}
                    >
                        <ChevronDown className="w-5 h-5 text-[#FF7A00]" />
                    </div>
                    </div>
                    <div
                    className={`overflow-hidden transition-all duration-500 ${
                        isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                    }`}
                    >
                    <p className="text-sm md:text-base text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                </div>
                </div>
            )
            })}
        </div>
    </>
  )
}
