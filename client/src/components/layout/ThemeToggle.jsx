import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";
import "./ThemeToggle.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="ch-theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className={`ch-theme-toggle__item ${!isDark ? "is-active" : ""}`}>
        <Sun size={14} strokeWidth={2.2} />
      </span>
      <span className={`ch-theme-toggle__item ${isDark ? "is-active" : ""}`}>
        <Moon size={14} strokeWidth={2.2} />
      </span>
    </button>
  );
}
