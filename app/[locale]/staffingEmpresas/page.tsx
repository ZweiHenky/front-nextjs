import HeroSection from "./components/hero-section"
import LogosCarousel from "./components/logos-carousel"
import BenefitsSection from "./components/benefits-section"
import LatamAdvantagesSection from "./components/latam-advantages-section"
import HowItWorksSection from "./components/how-it-works-section"
import FinalCtaSection from "./components/final-cta-section"


export default function Page() {
  return (
    <main className="font-['Poppins']">
      <HeroSection />
      <LogosCarousel />
      <BenefitsSection />
      <LatamAdvantagesSection />
      <HowItWorksSection />
      <FinalCtaSection />
    </main>
  )
}

