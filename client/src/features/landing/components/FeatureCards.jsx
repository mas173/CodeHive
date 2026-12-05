import { Link } from "react-router-dom";
import { FeatureIcon } from "./FeatureIcon.jsx";
import "./FeatureCards.css";

const FEATURE_ITEMS = [
  {
    id: "progress",
    title: "Track Your Progress",
    description: "Monitor your DSA journey with detailed analytics",
    to: "/problems",
  },
  {
    id: "roadmaps",
    title: "Follow Roadmaps",
    description: "Structured learning paths for your goals",
    to: "/roadmaps",
  },
  {
    id: "groups",
    title: "Join Study Groups",
    description: "Learn and grow together",
    to: "/study-groups",
  },
  {
    id: "challenges",
    title: "Take Challenges",
    description: "Test your skills & win rewards",
    to: "/challenges",
  },
  {
    id: "interviews",
    title: "Prepare for Interviews",
    description: "Ace your technical interviews",
    to: "/interviews",
  },
  {
    id: "ai",
    title: "Get AI Assistance",
    description: "Your personal study buddy",
    to: "/ai-assistant",
  },
];

export function FeatureCards() {
  return (
    <section className="ch-features" aria-label="Core platform capabilities">
      <div className="container">
        <div className="ch-features__grid">
          {FEATURE_ITEMS.map((item) => (
            <Link key={item.id} to={item.to} className="ch-feature-card">
              <div className="ch-feature-card__icon">
                <FeatureIcon type={item.id} />
              </div>
              <h3 className="ch-feature-card__title">{item.title}</h3>
              <p className="ch-feature-card__desc">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
