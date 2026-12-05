import { useState } from "react";
import { HeroSection } from "../components/HeroSection.jsx";
import { FeatureCards } from "../components/FeatureCards.jsx";
import { TrustedPlatforms } from "../components/TrustedPlatforms.jsx";
import { CompanionPreview } from "../components/CompanionPreview.jsx";
import { DemoModal } from "../components/DemoModal.jsx";
import "./LandingPage.css";

export function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="ch-landing">
      {/* Subtle organic mint wave shapes matching the landing mockup */}
      <div className="ch-landing__blob ch-landing__blob--top-right" aria-hidden="true" />
      <div className="ch-landing__blob ch-landing__blob--bottom-left" aria-hidden="true" />
      <div className="ch-landing__blob ch-landing__blob--bottom-right" aria-hidden="true" />

      <HeroSection onOpenDemo={() => setDemoOpen(true)} />
      <FeatureCards />
      <TrustedPlatforms />
      <CompanionPreview />

      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
