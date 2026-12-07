import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import BenefitsSection from "./BenefitsSection";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./HowItWorksSection";
import AboutSection from "./AboutSection";
import FaqSection from "./FaqSection";
import CtaSection from "./CtaSection";
import Footer from "./Footer";

// =====================================================
// LANDING PAGE
// Gabungan navbar (fixed) + semua section + footer
// =====================================================
export default function LandingPage() {
  return (
    <div className="bg-white text-[#16302b]">
      <Navbar />

      <main>
        <HeroSection />
        <BenefitsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
