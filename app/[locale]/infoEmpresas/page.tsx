
"use client"
 import ShootingStarsAndStarsBackgroundDemo from "./components/shooting-stars-and-stars-background-demo"
import TrustSection from "./components/trust-section"
import BenefitsSection from "./components/benefits-section"
import HowItWorksSection from "./components/how-it-works-section"
import TechMarqueeSection from "./components/tech-marquee-section"
import KPIsSection from "./components/kpis-section"
import PricingSection from "./components/pricing-section"
import TestimonialsSection from "./components/testimonials-section"
import FAQSection from "./components/faq-section"
import FinalCTASection from "./components/final-cta-section"


export default function AzkaitHeroLanding() {
  return (
    <div className="min-h-screen bg-[#020d23] relative overflow-hidden">
      {/* Animated Stars Background */}
      <ShootingStarsAndStarsBackgroundDemo />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-4 pt-20">
        {/* Main Title */}
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl leading-tight">
          Recibe <span className="bg-[#FF6B00] text-white px-3 py-1 rounded-lg inline-block mx-1">perfiles listos</span>{" "}
          para integrarse.
          <br />
          En menos <span className="bg-[#FF6B00] text-white px-3 py-1 rounded-lg inline-block mx-1">de 48 horas.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-neutral-300 text-base md:text-lg mb-8 max-w-2xl leading-relaxed">
          Encuentra y contrata a los mejores desarrolladores de LATAM en tiempo récord.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button className="bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-white rounded-full px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold text-lg">
            Buscar talento
          </button>
          <button className="border border-orange-500 text-orange-500 rounded-full px-8 py-4 hover:bg-orange-500 hover:text-white transition-all duration-300 font-semibold text-lg">
            Agendar llamada
          </button>
        </div>

        {/* Orange Glow Effect */}
        <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-gradient-radial from-[#FF6B00]/20 via-[#FF9900]/10 to-transparent blur-3xl z-0 pointer-events-none"></div>

        {/* Dashboard Image with Fusion Effect */}
        <div className="relative w-full max-w-5xl z-10">
          <img
            src="https://d25ltszcjeom5i.cloudfront.net/142306/ekurkzttzc/plant_emp.png"
            alt="Panel de Dashboard Azkait"
            className="w-full h-auto rounded-2xl shadow-2xl opacity-75 hover:opacity-90 transition-opacity duration-500"
          />

          {/* Gradient Overlay for Fusion */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020d23] rounded-2xl pointer-events-none"></div>
        </div>
      </section>



      {/* Trust Section */}
      <TrustSection />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Tech Marquee Section */}
      <TechMarqueeSection />

      {/* KPIs Section */}
      <KPIsSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA Section */}
      <FinalCTASection />

      {/* Footer */}
      {/* <Footer /> */}

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  )
}

