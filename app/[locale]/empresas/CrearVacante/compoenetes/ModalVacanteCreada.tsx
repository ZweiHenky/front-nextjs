"use client"

import { useState } from "react"
import { CheckCircle, Sparkles, Search, Mail, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { esLandingCompany } from "@/translate/es/landingCompany"
import { useTranslate } from "@/hooks/useTranslate"
//import { useRouter } from "next/navigation"

const directories = {
  es: esLandingCompany.createJob  
} 

export default function AzkaitModal() {

  const {locale, getDictionary} = useTranslate(directories)

  const {successModal} = getDictionary(locale)

  const [isOpen, setIsOpen] = useState(true)
  //const router = useRouter();

  if (!isOpen) {
    return (
        <></>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      {/* Background with blur effect */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-sm opacity-30"
        style={{
          
        }}
      />
      <div className="absolute inset-0 bg-slate-900/80" />

      {/* Modal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-slate-800 border-slate-700 shadow-2xl">
          <CardContent className="p-8 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsOpen(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">{successModal.title}</h2>
              <p className="text-xl text-slate-200 mb-4">{successModal.subtitle}</p>
              <p className="text-sm text-slate-400 leading-relaxed">
                {successModal.description}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {/* AI Match Option */}
              <div className="group flex items-start space-x-4 p-4 rounded-xl bg-slate-700/50 border border-slate-600 ">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 ">
                    {successModal.options.option1.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {successModal.options.option1.description}
                  </p>
                </div>

              </div>

              {/* Manual Search Option */}
              <div className="group flex items-start space-x-4 p-4 rounded-xl bg-slate-700/50 border border-slate-600 ">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ">
                  <Search className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 ">
                    {successModal.options.option2.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {successModal.options.option2.description}
                  </p>
                </div>

              </div>

              {/* Receive Applications Option - Highlighted */}
              <div className="group flex items-start space-x-4 p-4 bg-slate-700/50  rounded-xl border-2  border-slate-600 ">
                <div className="w-10 h-10 bg-orange-500/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ">
                  <Mail className="w-5 h-5 text-orange-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-200 mb-2 ">
                    {successModal.options.option3.title}
                  </h3>
                  <p className="text-sm text-slate-300leading-relaxed ">
                    {successModal.options.option3.description}
                  </p>
                </div>

              </div>
            </div>

            {/* Footer Link */}
            <div className="text-center">
              
            </div>

            {/* Azkait Branding */}
            <div className="absolute bottom-4 left-8">
              <div className="flex items-center space-x-2 text-slate-500">
                
                <span className="text-sm font-bold">
                  
                  
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
