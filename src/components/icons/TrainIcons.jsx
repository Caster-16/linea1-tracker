export function SideTrainIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 44 18" className={`side-train-svg ${className}`}>
      <rect x="1" y="2" width="42" height="13" rx="5" fill="currentColor" />
      <rect x="6" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <rect x="16" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <rect x="26" y="5" width="7" height="5" rx="1.5" fill="#ffffff" opacity="0.9" />
      <circle cx="10" cy="15.5" r="2" fill="#1e293b" />
      <circle cx="34" cy="15.5" r="2" fill="#1e293b" />
    </svg>
  );
}

export function FrontTrainIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="3" width="16" height="14" rx="3" />
      <path d="M4 11h16" />
      <circle cx="8.5" cy="14.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="14.5" r="1" fill="currentColor" />
      <path d="M7 20l2-3M17 20l-2-3" />
    </svg>
  );
}
