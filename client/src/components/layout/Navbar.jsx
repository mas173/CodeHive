import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { CodeHiveLogo } from "../common/CodeHiveLogo.jsx";
import { Button } from "../ui/Button.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";
import "./Navbar.css";

const PRIMARY_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/roadmaps", label: "Roadmaps" },
  { to: "/problems", label: "Problems" },
  { to: "/study-groups", label: "Study Groups" },
  { to: "/challenges", label: "Challenges" },
  { to: "/leaderboard", label: "Leaderboard" },
];

const MORE_LINKS = [
  { to: "/dashboard", label: "Personal Dashboard" },
  { to: "/sheets", label: "Coding Sheets" },
  { to: "/notes", label: "Notes Library" },
  { to: "/interviews", label: "Mock Interviews" },
  { to: "/study-rooms", label: "Live Study Rooms" },
  { to: "/analytics", label: "Analytics" },
  { to: "/ai-assistant", label: "AI Study Assistant" },
];

export function Navbar() {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="ch-navbar">
      <div className="container ch-navbar__inner">
        <Link to="/" className="ch-navbar__brand" aria-label="CodeHive home">
          <CodeHiveLogo />
        </Link>

        <nav className="ch-navbar__nav" aria-label="Primary navigation">
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `ch-navbar__link ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="ch-navbar__more" ref={dropdownRef}>
            <button
              type="button"
              className={`ch-navbar__link ch-navbar__more-btn ${moreOpen ? "is-open" : ""}`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((prev) => !prev)}
            >
              <span>More</span>
              <ChevronDown size={15} />
            </button>

            {moreOpen && (
              <div className="ch-navbar__dropdown" role="menu">
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `ch-navbar__dropdown-item ${isActive ? "is-active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="ch-navbar__actions">
          <ThemeToggle />
          <Button to="/login" variant="outline" size="sm" className="ch-navbar__auth-link">
            Log In
          </Button>
          <Button to="/signup" variant="primary" size="sm" className="ch-navbar__auth-link">
            Sign Up
          </Button>

          <button
            type="button"
            className="ch-navbar__mobile-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="ch-navbar__drawer">
          <div className="container ch-navbar__drawer-inner">
            <div className="ch-navbar__drawer-links">
              {[...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `ch-navbar__drawer-link ${isActive ? "is-active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="ch-navbar__drawer-auth">
              <Button to="/login" variant="outline" size="sm">
                Log In
              </Button>
              <Button to="/signup" variant="primary" size="sm">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
