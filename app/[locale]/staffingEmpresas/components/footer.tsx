import { Linkedin, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="w-full bg-[#0A0F1C] text-white">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 py-16 md:py-20">
        {/* Nombre de la empresa y lema */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">azkait</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            [ Conectamos talento tech con las mejores oportunidades del mundo ]
          </p>
        </div>

        {/* Bloques de navegación */}
        <div className="grid gap-8 md:grid-cols-3 md:gap-12 mb-16">
          {/* Azkait Hire */}
          <div className="text-center space-y-3">
            <h3 className="text-xl font-bold text-white">Azkait Hire</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Agiliza tu reclutamiento tech.</p>
          </div>

          {/* Azkait Staffing */}
          <div className="text-center space-y-3">
            <h3 className="text-xl font-bold text-white">Azkait Staffing</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Conecta equipos con talento validado.</p>
          </div>

          {/* Azkait Talent */}
          <div className="text-center space-y-3">
            <h3 className="text-xl font-bold text-white">Azkait Talent</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Impulsa tu carrera en tecnología.</p>
          </div>
        </div>

        {/* Separador sutil */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600/30 to-transparent mb-12"></div>

        {/* Redes sociales */}
        <div className="flex justify-center space-x-6 mb-12">
          <a
            href="#"
            className="group w-12 h-12 bg-gray-800/50 rounded-full flex items-center justify-center hover:bg-[#FF6B00]/20 hover:shadow-lg hover:shadow-[#FF6B00]/25 transition-all duration-300"
          >
            <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-[#FF6B00] transition-colors duration-300" />
          </a>
          <a
            href="#"
            className="group w-12 h-12 bg-gray-800/50 rounded-full flex items-center justify-center hover:bg-[#00E4EF]/20 hover:shadow-lg hover:shadow-[#00E4EF]/25 transition-all duration-300"
          >
            <Twitter className="w-5 h-5 text-gray-300 group-hover:text-[#00E4EF] transition-colors duration-300" />
          </a>
          <a
            href="#"
            className="group w-12 h-12 bg-gray-800/50 rounded-full flex items-center justify-center hover:bg-purple-500/20 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
          >
            <Instagram className="w-5 h-5 text-gray-300 group-hover:text-purple-400 transition-colors duration-300" />
          </a>
        </div>

        {/* Información legal */}
        <div className="text-center space-y-4">
          <p className="text-gray-400 text-sm">© 2024 Azkait. Todos los derechos reservados.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-[#FF6B00] transition-colors duration-300 underline underline-offset-4"
            >
              Términos y condiciones
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#FF6B00] transition-colors duration-300 underline underline-offset-4"
            >
              Política de privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
