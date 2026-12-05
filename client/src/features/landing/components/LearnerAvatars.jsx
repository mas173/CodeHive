import avatar1 from "../../../assets/images/avatar-1.jpg";
import avatar2 from "../../../assets/images/avatar-2.jpg";
import avatar3 from "../../../assets/images/avatar-3.jpg";
import avatar4 from "../../../assets/images/avatar-4.jpg";
import "./LearnerAvatars.css";

const LEARNERS = [
  { src: avatar1, alt: "CodeHive learner Alex" },
  { src: avatar2, alt: "CodeHive learner Maya" },
  { src: avatar3, alt: "CodeHive learner Liam" },
  { src: avatar4, alt: "CodeHive learner Aarav" },
];

export function LearnerAvatars() {
  return (
    <div className="ch-social-proof">
      <div className="ch-avatar-stack">
        {LEARNERS.map((learner) => (
          <img
            key={learner.alt}
            src={learner.src}
            alt={learner.alt}
            className="ch-avatar-stack__img"
          />
        ))}
        <span className="ch-avatar-stack__svg" aria-label="CodeHive learner Priya">
          <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
            <rect width="36" height="36" rx="18" fill="#DCFCE7" />
            <circle cx="18" cy="14" r="6" fill="#1F2937" />
            <path d="M7 33C8.8 25.8 13 23 18 23C23 23 27.2 25.8 29 33" fill="#16A34A" />
          </svg>
        </span>
      </div>

      <div className="ch-social-proof__meta">
        <span className="ch-social-proof__count">50K+</span>
        <span className="ch-social-proof__label">Active Learners</span>
      </div>

      <svg
        width="54"
        height="18"
        viewBox="0 0 54 18"
        fill="none"
        className="ch-social-proof__squiggle"
        aria-hidden="true"
      >
        <path
          d="M2 12C12 16 20 4 30 9C39 13.5 46 6 52 5"
          stroke="var(--brand-primary)"
          strokeOpacity="0.32"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
