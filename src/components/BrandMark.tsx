interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="bp-soft-grad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="48%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <radialGradient id="bp-soft-highlight" cx="25%" cy="18%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#bp-soft-grad)" />
      <rect width="64" height="64" rx="18" fill="url(#bp-soft-highlight)" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="16.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
      <rect x="12" y="16" width="38" height="26" rx="6" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="3.2" />
      <path d="M12 24H50" stroke="white" strokeWidth="2.2" strokeOpacity="0.72" />
      <rect x="33" y="29" width="16" height="21" rx="4.5" fill="#fdfaff" stroke="white" strokeWidth="2.5" />
      <rect x="36" y="34" width="10" height="8" rx="2" fill="#a78bfa" fillOpacity="0.6" />
      <circle cx="41" cy="45.5" r="1.4" fill="#38bdf8" />
      <path d="M22 42V49M17 49H27" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
