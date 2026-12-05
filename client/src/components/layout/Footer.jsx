import { Link } from "react-router-dom";
import { CodeHiveLogo } from "../common/CodeHiveLogo.jsx";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="ch-footer">
      <div className="container ch-footer__inner">
        <div className="ch-footer__left">
          <CodeHiveLogo size="sm" />
          <span className="ch-footer__tagline">
            Open-source collaborative DSA & career prep platform (MIT License)
          </span>
        </div>

        <nav className="ch-footer__links" aria-label="Footer navigation">
          <Link to="/roadmaps">Roadmaps</Link>
          <Link to="/problems">Problems</Link>
          <Link to="/sheets">Coding Sheets</Link>
          <Link to="/study-groups">Study Groups</Link>
          <Link to="/leaderboard">Leaderboard</Link>
        </nav>
      </div>
    </footer>
  );
}
