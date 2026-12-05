import beeMascot from "../../assets/images/codehive-bee.jpg";
import "./CodeHiveLogo.css";

export function CodeHiveLogo({ size = "md" }) {
  return (
    <span className={`ch-logo ch-logo--${size}`}>
      <span className="ch-logo__icon-wrap">
        <img
          src={beeMascot}
          alt="CodeHive bee mascot"
          className="ch-logo__img"
        />
      </span>
      <span className="ch-logo__wordmark">
        <span className="ch-logo__word-code">Code</span>
        <span className="ch-logo__word-hive">Hive</span>
      </span>
    </span>
  );
}
