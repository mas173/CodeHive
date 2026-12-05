import heroLearnersImg from "../../../assets/images/hero-learners.jpg";
import "./HeroIllustration.css";

export function HeroIllustration() {
  return (
    <div className="ch-hero-visual" aria-label="Students collaborating on CodeHive">
      <div className="ch-hero-visual__slogan" aria-hidden="true">
        <span>Build Skills</span>
        <span>Build Career</span>
      </div>

      <div className="ch-hero-visual__image-stage">
        <img
          src={heroLearnersImg}
          alt="Students collaborating around a laptop with the CodeHive emblem"
          className="ch-hero-visual__img"
        />
      </div>

      {/* Floating 365 Day Streak card */}
      <div className="ch-streak-card">
        <div className="ch-streak-card__top">
          <span className="ch-streak-card__flame" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12.5 2.5C12.5 2.5 17 6.8 17 11.4C17 12.6 16.5 13.7 15.8 14.5C16.6 13.8 17.5 12.5 17.7 10.9C19.2 12.4 20 14.4 20 16.2C20 20.1 16.4 22.5 12 22.5C7.6 22.5 4 20.1 4 15.8C4 12.6 6.2 9.8 8.3 8.1C8 10 8.8 11.4 9.7 12.1C9.5 9.1 10.8 5.2 12.5 2.5Z"
                fill="#F97316"
              />
              <path
                d="M12 13.5C13.6 14.8 14.5 16.2 14.5 17.8C14.5 19.3 13.4 20.4 12 20.4C10.6 20.4 9.5 19.3 9.5 17.8C9.5 16.5 10.4 15 12 13.5Z"
                fill="#FACC15"
              />
            </svg>
          </span>
          <span className="ch-streak-card__count">365</span>
        </div>
        <div className="ch-streak-card__bottom">
          <span className="ch-streak-card__label">Day Streak</span>
          <svg
            width="28"
            height="16"
            viewBox="0 0 28 16"
            fill="none"
            className="ch-streak-card__spark"
            aria-hidden="true"
          >
            <path
              d="M2 13L9 8.5L14 10.5L25 3"
              stroke="#16A34A"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.5 3H25V7.5"
              stroke="#16A34A"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Floating Trophy card */}
      <div className="ch-trophy-card" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <path
            d="M11 7H25V15C25 18.866 21.866 22 18 22C14.134 22 11 18.866 11 15V7Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.6"
          />
          <path
            d="M11 9.5H7.5C6.9 9.5 6.5 10 6.5 10.7C6.5 13.2 8.2 15.2 11 15.5"
            stroke="#CA8A04"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M25 9.5H28.5C29.1 9.5 29.5 10 29.5 10.7C29.5 13.2 27.8 15.2 25 15.5"
            stroke="#CA8A04"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M18 22V26.5" stroke="#CA8A04" strokeWidth="2.2" />
          <rect x="12.5" y="26.5" width="11" height="3.2" rx="1.2" fill="#EAB308" />
        </svg>
      </div>

      {/* Floating Lightbulb sketch */}
      <div className="ch-bulb-badge" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 7C12.4 7 9.5 9.9 9.5 13.5C9.5 15.9 10.8 18 12.8 19.1V21.5C12.8 22.1 13.3 22.6 13.9 22.6H18.1C18.7 22.6 19.2 22.1 19.2 21.5V19.1C21.2 18 22.5 15.9 22.5 13.5C22.5 9.9 19.6 7 16 7Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13.5 25.2H18.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16 2.5V4.5M6.2 6.8L7.6 8.2M25.8 6.8L24.4 8.2M3.5 13.5H5.5M26.5 13.5H28.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
