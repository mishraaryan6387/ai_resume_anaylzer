import { HeroSection } from "../components/HeroSection";
import { LogoStrip } from "../components/LogoStrip";
import { FeaturesSection } from "../components/FeaturesSection";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { CtaSection } from "../components/CtaSection";

interface LandingPageProps {
  onAnalyzeClick: () => void;
  onDemoClick: () => void;
}

export function LandingPage({ onAnalyzeClick, onDemoClick }: LandingPageProps) {
  return (
    <>
      <HeroSection onAnalyzeClick={onAnalyzeClick} onDemoClick={onDemoClick} />
      <LogoStrip />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CtaSection onAnalyzeClick={onAnalyzeClick} />
    </>
  );
}
