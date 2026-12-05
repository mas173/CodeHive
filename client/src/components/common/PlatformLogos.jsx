import "./PlatformLogos.css";

export function LeetCodeLogo() {
  return (
    <span className="ch-platform-logo" aria-label="LeetCode">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13.48 4.42L7.12 10.78C5.95 11.95 5.95 13.85 7.12 15.02L11.98 19.88C13.15 21.05 15.05 21.05 16.22 19.88L18.5 17.6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M11.5 14.5H19"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M15.6 6.5L13.48 4.42"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="ch-platform-logo__text">LeetCode</span>
    </span>
  );
}

export function GeeksforGeeksLogo() {
  return (
    <span className="ch-platform-logo" aria-label="GeeksforGeeks">
      <svg width="30" height="20" viewBox="0 0 36 20" fill="none" aria-hidden="true">
        <circle cx="9" cy="10" r="6" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="23" cy="10" r="6" stroke="currentColor" strokeWidth="2.4" />
        <path d="M9 10H14.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M17.5 10H23" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="ch-platform-logo__text ch-platform-logo__text--sm">
        GeeksforGeeks
      </span>
    </span>
  );
}

export function CodeforcesLogo() {
  return (
    <span className="ch-platform-logo" aria-label="Codeforces">
      <svg width="22" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <rect x="2" y="7" width="4.5" height="11" rx="1.2" fill="currentColor" opacity="0.7" />
        <rect x="9.5" y="2" width="4.5" height="16" rx="1.2" fill="currentColor" />
        <rect x="17" y="9" width="4.5" height="9" rx="1.2" fill="currentColor" opacity="0.85" />
      </svg>
      <span className="ch-platform-logo__text ch-platform-logo__text--caps">
        CODEFORCES
      </span>
    </span>
  );
}

export function HackerRankLogo() {
  return (
    <span className="ch-platform-logo" aria-label="HackerRank">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5L20.5 7.3V16.7L12 21.5L3.5 16.7V7.3L12 2.5Z"
          fill="currentColor"
        />
        <path
          d="M9.2 8V16M14.8 8V16M9.2 12H14.8"
          stroke="var(--bg-page)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="ch-platform-logo__text">HackerRank</span>
    </span>
  );
}

export function GitHubLogo() {
  return (
    <span className="ch-platform-logo" aria-label="GitHub">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z"
        />
      </svg>
      <span className="ch-platform-logo__text">GitHub</span>
    </span>
  );
}
