import { HeroSection } from "./components/HeroSection";
import { FeatureSection } from "./components/FeatureSection";
import { HowItWorkSection } from "./components/HowItWorkSection";
import { SecurityArchitectureSection } from "./components/SecurityArchitectureSection";
import { TrustSection } from "./components/TrustSection";
import { FooterSection } from "./components/FooterSection";

export function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F5F6F2] dark:bg-[#0A0E0D]">
      <HeroSection />
      <FeatureSection />
      <HowItWorkSection />
      <SecurityArchitectureSection />
      <TrustSection />
      <FooterSection />
    </main>
  );
}
