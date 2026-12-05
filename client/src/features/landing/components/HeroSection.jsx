import { ArrowRight, Play } from "lucide-react";
import { Button } from "../../../components/ui/Button.jsx";
import { HeroIllustration } from "./HeroIllustration.jsx";
import { LearnerAvatars } from "./LearnerAvatars.jsx";
import "./HeroSection.css";

export function HeroSection({ onOpenDemo }) {
  return (
    <section className="ch-hero" aria-label="Introduction">
      <div className="container">
        <div className="ch-hero__grid">
          <div className="ch-hero__content">
            <div className="ch-hero__pill">
              <span aria-hidden="true">🚀</span>
              <span>Learn</span>
              <span aria-hidden="true">•</span>
              <span>Practice</span>
              <span aria-hidden="true">•</span>
              <span>Collaborate</span>
            </div>

            <div className="ch-hero__brand-row">
              <h1 className="ch-hero__brand" aria-label="CodeHive">
                <span className="ch-hero__brand-code" aria-hidden="true">Code</span>
                <span className="ch-hero__brand-hive" aria-hidden="true">Hive</span>
              </h1>
              <svg
                width="34"
                height="32"
                viewBox="0 0 34 32"
                fill="none"
                className="ch-hero__rays"
                aria-hidden="true"
              >
                <path
                  d="M4 16L12 4M12 22L27 14M14 28L30 27"
                  stroke="#22C55E"
                  strokeOpacity="0.6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="ch-hero__headline">
              Learn Together. Code Consistently.
              <span className="ch-hero__headline-accent">Grow Together.</span>
            </p>

            <p className="ch-hero__subtitle">
              An open-source platform for tracking DSA progress, following learning
              roadmaps, and preparing for technical interviews with a vibrant developer
              community.
            </p>

            <div className="ch-hero__actions">
              <Button to="/signup" variant="primary" size="lg">
                Get Started Free <ArrowRight size={18} />
              </Button>
              <Button variant="outline" size="lg" onClick={onOpenDemo}>
                <span className="ch-hero__play-circle" aria-hidden="true">
                  <Play size={11} fill="currentColor" />
                </span>
                Watch Demo
              </Button>
            </div>

            <LearnerAvatars />
          </div>

          <div className="ch-hero__visual">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
