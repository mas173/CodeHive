import { ArrowLeft, Layers } from "lucide-react";
import { Button } from "../ui/Button.jsx";
import "./FeaturePreviewPage.css";

export function FeaturePreviewPage({
  title,
  srsRef,
  featureDir,
  summary,
  highlights = [],
}) {
  return (
    <section className="ch-feature-page">
      <div className="container">
        <div className="ch-feature-page__card">
          <div className="ch-feature-page__badge">
            <Layers size={15} />
            <span>{srsRef}</span>
          </div>
          <h1 className="ch-feature-page__title">{title}</h1>
          <p className="ch-feature-page__summary">{summary}</p>

          {highlights.length > 0 && (
            <ul className="ch-feature-page__list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          <div className="ch-feature-page__meta">
            Module path: <code>{featureDir}</code>
          </div>

          <div className="ch-feature-page__actions">
            <Button to="/" variant="outline" size="md">
              <ArrowLeft size={16} /> Back to Home
            </Button>
            <Button to="/signup" variant="primary" size="md">
              Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
