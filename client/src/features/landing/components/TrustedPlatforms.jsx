import {
  CodeforcesLogo,
  GeeksforGeeksLogo,
  GitHubLogo,
  HackerRankLogo,
  LeetCodeLogo,
} from "../../../components/common/PlatformLogos.jsx";
import "./TrustedPlatforms.css";

export function TrustedPlatforms() {
  return (
    <section className="ch-trusted" aria-label="Supported coding platforms">
      <div className="container">
        <p className="ch-trusted__heading">
          Trusted by <span className="ch-trusted__highlight">50,000+</span> Learners
        </p>
        <div className="ch-trusted__logos">
          <LeetCodeLogo />
          <GeeksforGeeksLogo />
          <CodeforcesLogo />
          <HackerRankLogo />
          <GitHubLogo />
        </div>
      </div>
    </section>
  );
}
