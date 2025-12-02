"use client";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Juan Pérez",
    role: "CTO",
    company: "TechStartup",
    image: "/placeholder.svg?height=60&width=60",
    quote:
      "Azkait transformó completamente nuestro proceso de contratación. En menos de una semana encontramos al desarrollador senior que necesitábamos. Su equipo entiende perfectamente las necesidades del mercado tech.",
    rating: 5,
    initials: "JP",
  },
  {
    name: "María González",
    role: "Head of Engineering",
    company: "DataFlow",
    image: "/placeholder.svg?height=60&width=60",
    quote:
      "La calidad del talento que nos conectaron superó nuestras expectativas. El matching fue perfecto y el proceso súper ágil. Definitivamente nuestra plataforma de reclutamiento tech favorita.",
    rating: 5,
    initials: "MG",
  },
  {
    name: "Carlos Mendoza",
    role: "Founder & CEO",
    company: "InnovateLab",
    image: "/placeholder.svg?height=60&width=60",
    quote:
      "Formamos un equipo completo de 5 desarrolladores en 2 semanas. La velocidad y calidad del servicio es increíble. Azkait entiende las necesidades de las startups tech.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Ana Rodríguez",
    role: "VP Technology",
    company: "ScaleUp",
    image: "/placeholder.svg?height=60&width=60",
    quote:
      "El soporte personalizado y la garantía nos dieron total confianza. Los desarrolladores se integraron perfectamente a nuestra cultura desde el primer día. Resultados excepcionales.",
    rating: 5,
    initials: "AR",
  },
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentReview = testimonials[currentTestimonial];

  return (
    <section className="relative bg-[#020d23] py-20 px-4 md:px-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-cyan-400/3 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            ¿Qué Dicen{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] bg-clip-text text-transparent">
              Sobre Nosotros
            </span>
            ?
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* KPI Card - Left */}
          <div className="flex justify-center lg:justify-end">
            <div className="bg-gradient-to-br from-[#FF6B00] to-[#FF9900] rounded-3xl p-8 lg:p-12 shadow-2xl max-w-md w-full">
              <div className="text-center">
                <div className="text-white text-4xl lg:text-5xl xl:text-6xl font-bold mb-4">
                  1,274+
                </div>
                <div className="text-white/90 text-lg lg:text-xl font-medium leading-relaxed">
                  Contrataciones exitosas realizadas
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 opacity-20">
                <div className="w-8 h-8 relative">
                  <div className="absolute top-0 right-0 w-2 h-2 bg-white rounded-full"></div>
                  <div className="absolute top-3 right-3 w-1 h-1 bg-white rounded-full"></div>
                  <div className="absolute top-1 right-6 w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Card - Right */}
          <div className="flex justify-center lg:justify-start">
            <div className="bg-white/[0.08] backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-10 max-w-lg w-full relative overflow-hidden">
              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B00]/5 via-transparent to-cyan-400/5 rounded-3xl"></div>

              <div className="relative z-10">
                {/* Rating */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-white font-semibold text-lg">
                    4.9/5
                  </span>
                  <span className="text-slate-400 text-sm">(127 reseñas)</span>
                </div>

                {/* Quote */}
                <blockquote className="text-white text-base lg:text-lg leading-relaxed mb-8 italic font-medium min-h-[120px] flex items-center">
                  <span className="transition-opacity duration-500">
                    {'"'}
                    {currentReview.quote}
                    {'"'}
                  </span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF9900] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {currentReview.initials}
                    </div>
                    {/* Space for real image */}
                    <img
                      src={currentReview.image || "/placeholder.svg"}
                      alt={currentReview.name}
                      className="absolute inset-0 w-full h-full object-cover rounded-full opacity-0"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">
                      {currentReview.name}
                    </h4>
                    <p className="text-slate-300 text-sm">
                      {currentReview.role}, {currentReview.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress indicators */}
              <div className="flex gap-2 mt-8 justify-center">
                {testimonials.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      index === currentTestimonial
                        ? "w-8 bg-[#FF6B00]"
                        : "w-2 bg-white/20"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-300 text-lg mb-6">
            ¿Listo para ser el próximo caso de éxito?
          </p>
          <button className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Comenzar ahora
          </button>
        </div>
      </div>
    </section>
  );
}
