export function FeatureIcon({ type }) {
  switch (type) {
    case "progress":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="18" width="5" height="9" rx="1.5" fill="#86EFAC" />
          <rect x="12" y="13" width="5" height="14" rx="1.5" fill="#22C55E" />
          <rect x="20" y="7" width="5" height="20" rx="1.5" fill="#15803D" />
          <circle cx="22.5" cy="5.5" r="2.2" fill="#4ADE80" />
        </svg>
      );
    case "roadmaps":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M4 8L11.5 5V24L4 27V8Z" fill="#4ADE80" />
          <path d="M11.5 5L20.5 8V27L11.5 24V5Z" fill="#16A34A" />
          <path d="M20.5 8L28 5V24L20.5 27V8Z" fill="#86EFAC" />
        </svg>
      );
    case "groups":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="11" r="3.6" fill="#15803D" />
          <path d="M9.5 25C9.5 20.8 12.4 18.2 16 18.2C19.6 18.2 22.5 20.8 22.5 25" fill="#16A34A" />
          <circle cx="8.5" cy="13.5" r="2.7" fill="#4ADE80" />
          <path d="M3.5 25C3.5 22 5.7 20 8.5 20" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
          <circle cx="23.5" cy="13.5" r="2.7" fill="#4ADE80" />
          <path d="M28.5 25C28.5 22 26.3 20 23.5 20" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "challenges":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M10 6H22V13C22 16.3 19.3 19 16 19C12.7 19 10 16.3 10 13V6Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.5"
          />
          <path d="M10 8.5H6.8C6.2 8.5 5.8 9 5.8 9.6C5.8 12 7.5 13.7 10 14" stroke="#CA8A04" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M22 8.5H25.2C25.8 8.5 26.2 9 26.2 9.6C26.2 12 24.5 13.7 22 14" stroke="#CA8A04" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 19V23.5" stroke="#CA8A04" strokeWidth="2" />
          <rect x="11" y="23.5" width="10" height="3" rx="1.2" fill="#EAB308" />
        </svg>
      );
    case "interviews":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M17.8 4L8.5 17H15.5L14.2 28L23.5 15H16.5L17.8 4Z"
            fill="#FACC15"
            stroke="#EAB308"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai":
    default:
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M11 4V7M21 4V7M11 25V28M21 25V28M4 11H7M4 21H7M25 11H28M25 21H28"
            stroke="#4ADE80"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="7.5" y="7.5" width="17" height="17" rx="4" fill="#16A34A" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            AI
          </text>
        </svg>
      );
  }
}
