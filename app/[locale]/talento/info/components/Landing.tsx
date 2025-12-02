"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Users,
  MapPin,
  CheckCircle,
  Upload,
  Zap,
  Handshake,
  Star,
  Clock,
  Briefcase,
  MessageSquare,
  Eye,
  HeartHandshake,
  Users2,
  Check,
  X,
} from "lucide-react";

export default function Landing() {
  // Carousel state
  // Auto-advance carousel

  return (
    <div className="min-h-screen bg-[#080F1C] text-white overflow-hidden">

      {/* Hero Section */}
      <div className="relative">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4379FF]/10 via-transparent to-[#FF5C2A]/5" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Stats badges */}
              <div className="flex flex-wrap gap-3">
                <Badge
                  variant="outline"
                  className="border-[#4379FF]/30 bg-[#4379FF]/10 text-[#4379FF] px-4 py-2 text-sm font-medium"
                >
                  <Users className="w-4 h-4 mr-2" />
                  +500 vacantes activas
                </Badge>
                <Badge
                  variant="outline"
                  className="border-[#4379FF]/30 bg-[#4379FF]/10 text-[#4379FF] px-4 py-2 text-sm font-medium"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Talento validado
                </Badge>
                <Badge
                  variant="outline"
                  className="border-[#4379FF]/30 bg-[#4379FF]/10 text-[#4379FF] px-4 py-2 text-sm font-medium"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Mejores empresas de LATAM y EE. UU
                </Badge>
              </div>

              {/* Main heading */}
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                  Creamos conexiones{" "}
                  <span className="text-[#4379FF]">tech reales</span>
                </h1>

                <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                  Potencia tu perfil con ayuda de especialistas y conecta con
                  vacantes que sí hacen match contigo
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => (window.location.href = "/talento/login")}
                  size="lg"
                  className="bg-[#FF5C2A] hover:bg-[#FF5C2A]/90 text-white px-8 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#FF5C2A]/25"
                >
                  Ver vacantes
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Button
                  onClick={() => (window.location.href = "/talento/register")}
                  variant="outline"
                  size="lg"
                  className="border-[#4379FF] text-[#4379FF] hover:bg-[#4379FF] hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-200 bg-transparent"
                >
                  Sube tu CV
                </Button>
              </div>

              {/* Trust indicators */}
            </div>

            {/* Right Content - Professional Talent Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {/* Top row */}
                <div className="space-y-6">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4379FF]/20 to-[#FF5C2A]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl">
                      <img
                        src="/landingTalento/front.webp?height=280&width=240"
                        alt="Desarrolladora profesional"
                        className="w-full h-70 object-cover rounded-xl"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-1 bg-[#4379FF] text-white px-3 py-1 rounded-full text-sm font-medium">
                      Frontend Dev
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-[0]">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C2A]/20 to-[#4379FF]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl px-[]">
                      <img
                        src="/landingTalento/Data.dwebp?height=280&width=240"
                        alt="Especialista en datos profesional"
                        className="w-full h-70 object-cover rounded-xl"
                      />
                    </div>
                    <div className="absolute -bottom-2 -left-1 bg-[#FF5C2A] text-white px-3 py-1 rounded-full text-sm font-medium">
                      Data Science
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom row */}
              <div className="grid grid-cols-2 gap-6 mt-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4379FF]/20 to-[#FF5C2A]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl">
                    <img
                      src="/landingTalento/cyberseg.webp?height=280&width=240"
                      alt="Especialista en ciberseguridad"
                      className="w-full h-60 object-cover rounded-xl"
                    />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-[#4379FF] text-white px-3 py-1 rounded-full text-sm font-medium">
                    Cybersecurity
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C2A]/20 to-[#4379FF]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl">
                    <img
                      src="/landingTalento/QA.webp?height=280&width=240"
                      alt="Ingeniera QA profesional"
                      className="w-full h-60 object-cover rounded-xl"
                    />
                  </div>
                  <div className="absolute -top-1 -left-1 bg-[#FF5C2A] text-white px-3 py-1 rounded-full text-sm font-medium">
                    QA Engineer
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              {/*  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <div className="text-2xl font-bold text-[#4379FF]">98%</div>
                <div className="text-xs text-gray-300">Match rate</div>
              </div> */}

              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <div className="text-2xl font-bold text-[#FF5C2A]">24h</div>
                <div className="text-xs text-gray-300">Respuesta promedio</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#4379FF] rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-[#FF5C2A] rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-[#4379FF] rounded-full animate-pulse delay-500"></div>
      </div>

      {/* How It Works Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              ¿Cómo funciona <span className="text-[#4169E1]">Azkait</span> para
              ti?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Tres pasos simples para conectar con las mejores oportunidades
              tech
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Step 1 */}
            <div className="relative group">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-full transition-all duration-300 hover:border-[#FF6433]/30 hover:shadow-lg hover:shadow-[#FF6433]/10">
                {/* Step Number */}
                <div className="flex items-center justify-center w-16 h-16 bg-[#FF6433] text-white text-2xl font-bold rounded-full mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  1
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-[#FF6433]/10 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-[#FF6433]" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Sube tu CV
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Sube tu perfil y accede a oportunidades validadas sin perder
                    tiempo
                  </p>
                </div>
              </div>

              {/* Connector Line - Hidden on mobile */}
              <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-12 w-6 lg:w-12 h-0.5 bg-gradient-to-r from-[#FF6433] to-[#4169E1] transform -translate-y-1/2"></div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-full transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/10">
                {/* Step Number */}
                <div className="flex items-center justify-center w-16 h-16 bg-[#4169E1] text-white text-2xl font-bold rounded-full mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  2
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-[#4169E1]/10 rounded-full flex items-center justify-center">
                    <Zap className="w-8 h-8 text-[#4169E1]" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Hacemos match por ti
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Nuestros especialistas y algoritmos seleccionan las vacantes
                    que sí van contigo
                  </p>
                </div>
              </div>

              {/* Connector Line - Hidden on mobile */}
              <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-12 w-6 lg:w-12 h-0.5 bg-gradient-to-r from-[#4169E1] to-[#FF6433] transform -translate-y-1/2"></div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-full transition-all duration-300 hover:border-[#FF6433]/30 hover:shadow-lg hover:shadow-[#FF6433]/10">
                {/* Step Number */}
                <div className="flex items-center justify-center w-16 h-16 bg-[#FF6433] text-white text-2xl font-bold rounded-full mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  3
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-[#FF6433]/10 rounded-full flex items-center justify-center">
                    <Handshake className="w-8 h-8 text-[#FF6433]" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Conecta directo con empresas
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Postula en un clic. Las empresas te responden en menos de
                    24h
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#080F1C] to-[#0A0F1B]">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Historias reales de talento tech que encontró su{" "}
              <span className="text-[#FF6433]">lugar con Azkait</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ellos ya encontraron un espacio donde su talento es reconocido.
              Hoy impulsan proyectos clave en empresas líderes de LATAM y EE.
              UU.
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative overflow-hidden">
            {/* Testimonials Cards - Infinite Scroll */}
            <div className="flex gap-6 animate-scroll">
              {/* Duplicar los testimonios para efecto infinito */}
              {/* Testimonial 1 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  {/* Profile Image */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Ana Ruiz"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="México"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>

                  {/* Name and Role */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Ana Ruiz
                    </h3>
                    <p className="text-gray-300 text-sm">Backend Engineer</p>

                    {/* Company Logo */}
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        TechCorp Inc.
                      </span>
                    </div>
                  </div>

                  {/* Badge */}
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    100% remoto
                  </Badge>
                </div>

                {/* Testimonial */}
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    &quot;Gracias a Azkait encontré una vacante remota en menos
                    de 1 semana. Me sentí acompañada durante todo el
                    proceso.&quot;
                  </p>
                </div>
              </div>

              {/* Repetir los otros 3 testimonios de la misma manera */}
              {/* Testimonial 2 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Carlos Mendoza"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Colombia"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Carlos Mendoza
                    </h3>
                    <p className="text-gray-300 text-sm">Data Scientist</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        FinData Solutions
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    +20 entrevistas
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    &quot;Los reclutadores de Azkait entendieron exactamente mi
                    perfil y me conectaron con empresas donde realmente
                    valoraron mis habilidades.&quot;
                  </p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Gabriela Torres"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Argentina"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Gabriela Torres
                    </h3>
                    <p className="text-gray-300 text-sm">Frontend Developer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        InnovateTech
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    First job in tech
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Como junior, pensé que sería difícil conseguir mi primer trabajo. Azkait me ayudó a mejorar mi
  perfil y conectarme con empresas que apuestan por nuevo talento."`}
                  </p>
                </div>
              </div>

              {/* Testimonial 4 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Miguel Herrera"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Perú"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Miguel Herrera
                    </h3>
                    <p className="text-gray-300 text-sm">DevOps Engineer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        CloudNative Inc.
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    Salario +30%
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Conseguí un aumento salarial del 30% gracias a Azkait. Su equipo me ayudó a negociar y valorar
  correctamente mi experiencia en el mercado actual."`}
                  </p>
                </div>
              </div>

              {/* Duplicar todos los testimonios para efecto infinito */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Ana Ruiz"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="México"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Ana Ruiz
                    </h3>
                    <p className="text-gray-300 text-sm">Backend Engineer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        TechCorp Inc.
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    100% remoto
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Gracias a Azkait encontré una vacante remota en menos de 1 semana. Me sentí acompañada durante todo
  el proceso."`}
                  </p>
                </div>
              </div>

              {/* Continuar duplicando los otros testimonios... */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Carlos Mendoza"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Colombia"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Carlos Mendoza
                    </h3>
                    <p className="text-gray-300 text-sm">Data Scientist</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        FinData Solutions
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    +20 entrevistas
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Los reclutadores de Azkait entendieron exactamente mi perfil y me conectaron con empresas donde
  realmente valoraron mis habilidades."`}
                  </p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Gabriela Torres"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Argentina"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Gabriela Torres
                    </h3>
                    <p className="text-gray-300 text-sm">Frontend Developer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        InnovateTech
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    First job in tech
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Como junior, pensé que sería difícil conseguir mi primer trabajo. Azkait me ayudó a mejorar mi
  perfil y conectarme con empresas que apuestan por nuevo talento."`}
                  </p>
                </div>
              </div>

              {/* Testimonial 4 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Miguel Herrera"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Perú"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Miguel Herrera
                    </h3>
                    <p className="text-gray-300 text-sm">DevOps Engineer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        CloudNative Inc.
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    Salario +30%
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Conseguí un aumento salarial del 30% gracias a Azkait. Su equipo me ayudó a negociar y valorar
  correctamente mi experiencia en el mercado actual."`}
                  </p>
                </div>
              </div>

              {/* Duplicar todos los testimonios para efecto infinito */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Ana Ruiz"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="México"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Ana Ruiz
                    </h3>
                    <p className="text-gray-300 text-sm">Backend Engineer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        TechCorp Inc.
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    100% remoto
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Gracias a Azkait encontré una vacante remota en menos de 1 semana. Me sentí acompañada durante todo
  el proceso."`}
                  </p>
                </div>
              </div>

              {/* Continuar duplicando los otros testimonios... */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Carlos Mendoza"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Colombia"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Carlos Mendoza
                    </h3>
                    <p className="text-gray-300 text-sm">Data Scientist</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        FinData Solutions
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    +20 entrevistas
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
<p className="text-gray-200 italic">
  {`"Los reclutadores de Azkait entendieron exactamente mi
  perfil y me conectaron con empresas donde realmente
  valoraron mis habilidades."`}
</p>

                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Gabriela Torres"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Argentina"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Gabriela Torres
                    </h3>
                    <p className="text-gray-300 text-sm">Frontend Developer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        InnovateTech
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#FF6433]/20 text-[#FF6433] border-[#FF6433]/30 text-xs">
                    First job in tech
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Como junior, pensé que sería difícil conseguir mi primer trabajo. Azkait me ayudó a mejorar mi
  perfil y conectarme con empresas que apuestan por nuevo talento."`}
                  </p>
                </div>
              </div>

              {/* Testimonial 4 */}
              <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 w-[350px] flex-shrink-0 transition-all duration-300 hover:border-[#4169E1]/30 hover:shadow-lg hover:shadow-[#4169E1]/5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4169E1]">
                      <img
                        src="/placeholder.svg?height=64&width=64"
                        alt="Miguel Herrera"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <img
                        src="/placeholder.svg?height=20&width=20"
                        alt="Perú"
                        className="w-5 h-5 rounded-full border border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">
                      Miguel Herrera
                    </h3>
                    <p className="text-gray-300 text-sm">DevOps Engineer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-5 h-5 bg-white rounded-full overflow-hidden">
                        <img
                          src="/placeholder.svg?height=20&width=20"
                          alt="Empresa"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        CloudNative Inc.
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-[#4169E1]/20 text-[#4169E1] border-[#4169E1]/30 text-xs">
                    Salario +30%
                  </Badge>
                </div>
                <div className="mb-4">
                  <div className="text-[#FF6433] mb-1">
                    <div className="flex gap-1">
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                      <Star className="w-4 h-4 fill-[#FF6433]" />
                    </div>
                  </div>
                  <p className="text-gray-200 italic">
                    {`"Conseguí un aumento salarial del 30% gracias a Azkait. Su equipo me ayudó a negociar y valorar
  correctamente mi experiencia en el mercado actual."`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-6 bg-[#020d23]">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              🔍 ¿Buscar trabajo solo o con{" "}
              <span className="text-[#FF7531]">Azkait</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Compara y decide cómo quieres avanzar en tu carrera tech
            </p>
          </div>

          {/* Comparison Table */}
          <div className="relative overflow-hidden rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm">
            {/* Table Header */}
            <div className="grid grid-cols-3 text-center border-b border-gray-700/50">
              <div className="p-6 font-semibold text-gray-300">Comparativa</div>
              <div className="p-6 font-bold text-white bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-8 h-8 bg-gray-700/50 rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gray-300"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <span>Buscar por tu cuenta</span>
                </div>
              </div>
              <div className="p-6 font-bold text-white bg-[#FF7531]/10">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-8 h-8 bg-[#FF7531]/20 rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[#FF7531]"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <span className="text-[#FF7531]">Con Azkait</span>
                </div>
              </div>
            </div>

            {/* Table Rows */}
            {/* Row 1: Tiempo invertido */}
            <div className="grid grid-cols-3 border-b border-gray-700/50">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">
                    Tiempo invertido
                  </span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-medium">Alto</span>
                  <div className="w-6 h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">Bajo</span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Calidad de vacantes */}
            <div className="grid grid-cols-3 border-b border-gray-700/50">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">
                    Calidad de vacantes
                  </span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 font-medium">Irregular</span>
                  <div className="w-6 h-6 rounded-full bg-yellow-400/20 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-yellow-400"
                    >
                      <path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86L7.86 2z"></path>
                      <path d="M12 8v4"></path>
                      <path d="M12 16h.01"></path>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">
                    Validado y filtrado
                  </span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Feedback */}
            <div className="grid grid-cols-3 border-b border-gray-700/50">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">Feedback</span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-medium">Casi nunca</span>
                  <div className="w-6 h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">
                    Siempre recibes respuesta
                  </span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 4: Visibilidad */}
            <div className="grid grid-cols-3 border-b border-gray-700/50">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">Visibilidad</span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-medium">Limitada</span>
                  <div className="w-6 h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">
                    Potenciada por nuestro equipo e IA
                  </span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 5: Acompañamiento */}
            <div className="grid grid-cols-3 border-b border-gray-700/50">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">Acompañamiento</span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-medium">Ninguno</span>
                  <div className="w-6 h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">
                    Sí, durante todo el proceso
                  </span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 6: Comunidad */}
            <div className="grid grid-cols-3">
              <div className="p-6 flex items-center">
                <div className="flex items-center gap-3">
                  <Users2 className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-white">Comunidad</span>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-gray-800/50 border-r border-gray-700/50">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-medium">No hay</span>
                  <div className="w-6 h-6 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-center bg-[#FF7531]/5">
                <div className="flex items-center gap-2">
                  <span className="text-green-400 font-medium">
                    Acceso a comunidad tech
                  </span>
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <Button
              onClick={() => (window.location.href = "/talento/register")}
              size="lg"
              className="bg-[#FF7531] hover:bg-[#FF7531]/90 text-white px-10 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#FF7531]/25"
            >
              👉 Empieza con Azkait, gratis y sin compromiso
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1f2e] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Logo and Tagline */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">azkait</h2>
            <p className="text-gray-400 text-lg">
              {" "}
              Conectamos talento tech con las mejores oportunidades del mundo{" "}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Azkait Hire */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Azkait Hire
              </h3>
              <p className="text-gray-400">Agiliza tu reclutamiento tech.</p>
            </div>

            {/* Azkait Staffing */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Azkait Staffing
              </h3>
              <p className="text-gray-400">
                Conecta equipos con talento validado.
              </p>
            </div>

            {/* Azkait Talent */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Azkait Talent
              </h3>
              <p className="text-gray-400">Impulsa tu carrera en tecnología.</p>
            </div>
          </div>

          {/* Copyright and Legal Links */}
          <div className="text-center border-t border-gray-700/50 pt-8">
            <p className="text-gray-400 mb-4">
              © 2024 Azkait. Todos los derechos reservados.
            </p>
            <div className="flex justify-center gap-8">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors underline underline-offset-4"
              >
                Términos y condiciones
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors underline underline-offset-4"
              >
                Política de privacidad
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
