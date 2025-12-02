import { Users, Shield, Headphones } from "lucide-react"

export default function BenefitsSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-[#0A0F1C]">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Encabezado centrado */}
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Contrata talento tech sin complicaciones
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Nos encargamos de todo: selección, validación y soporte. Tú solo eliges al perfil ideal y nosotros hacemos
            que llegue a tu equipo en tiempo récord.
          </p>
        </div>

        {/* Grid de beneficios */}
        <div className="grid gap-8 md:gap-12 lg:grid-cols-3">
          {/* Beneficio 1 */}
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-[#00E4EF]/20 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-[#00E4EF]" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-white">Acceso inmediato a talento validado</h3>
              <p className="text-gray-300 leading-relaxed">
                Miles de perfiles tech listos para integrarse en modalidad remota o híbrida, sin procesos lentos ni
                improvisaciones.
              </p>
            </div>
          </div>

          {/* Beneficio 2 */}
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-[#FF6B00]/20 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#FF6B00]" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-white">Habilidades técnicas garantizadas</h3>
              <p className="text-gray-300 leading-relaxed">
                Todos los candidatos son validados por especialistas tech a través de filtros técnicos y entrevistas
                estructuradas.
              </p>
            </div>
          </div>

          {/* Beneficio 3 */}
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-[#FF8800]/20 rounded-2xl flex items-center justify-center">
                <Headphones className="w-8 h-8 text-[#FF8800]" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-white">Acompañamiento experto</h3>
              <p className="text-gray-300 leading-relaxed">
                Te asesoramos en cada etapa del proceso: desde la vacante hasta la integración exitosa del nuevo
                talento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
