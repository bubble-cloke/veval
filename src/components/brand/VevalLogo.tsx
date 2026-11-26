export function VevalMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="11" className="fill-brand-600" />
      <path
        d="M11 14 L18 29 L30.5 10"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VevalLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 172 48"
      fill="none"
      role="img"
      aria-label="veval"
      className={className}
    >
      <rect x="4" y="4" width="40" height="40" rx="11" className="fill-brand-600" />
      <path
        d="M15 18 L22 33 L34.5 14"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M60 14 L68 34 L76 14" />
        <path d="M99.4 31.8 A9.5 9.5 0 1 1 103.5 24" />
        <path d="M84.5 24 L103.5 24" />
        <path d="M112 14 L120 34 L128 14" />
        <circle cx="146" cy="24" r="9.5" />
        <path d="M155.5 14 L155.5 34" />
        <path d="M164 14 L164 34" />
      </g>
    </svg>
  );
}
