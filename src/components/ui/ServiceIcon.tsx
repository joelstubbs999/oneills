type IconProps = {
  className?: string;
};

// Minimal line icons, one stroke weight, no fill — kept consistent with the
// site's technical-drawing signature rather than a mismatched icon set.
const icons: Record<string, (props: IconProps) => React.ReactNode> = {
  "structural-groundworks": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 12h22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12v9h16v-9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 24h20M8 21l-2 3M12 21l-2 3M16 21l-2 3M20 21l-2 3M24 21l-2 3"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M3 12l3-4 3 4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  "drainage-systems": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 15.5V22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 22h9M16 22h-9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 22v5M25 22v5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 8.5h6M13 11.5h6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
  "driveways-block-paving": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="24" height="20" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 12h8m4 0h12M4 18h4m8 0h12M4 24h8m4 0h12M8 6v6M20 6v6M12 12v6M28 12v6M8 18v6M20 18v6"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  ),
  "patios-landscaping": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M4 26h24" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="20" width="7" height="6" stroke="currentColor" strokeWidth="1.2" />
      <rect x="14" y="20" width="7" height="6" stroke="currentColor" strokeWidth="1.2" />
      <rect x="22" y="20" width="4" height="6" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M16 18c0-4-3-5-3-9 4 0 6 3 6 6 0-3 2-6 6-6 0 4-3 5-3 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "brickwork-repointing": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="24" height="20" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 12h24M4 19h24M10 6v6M22 6v6M4 12.5v6.5M16 12v7M28 12.5v6.5M10 19v7M22 19v7"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  ),
  "steps-ramps-concrete": ({ className }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 26v-5h5v-5h5v-5h5v-5h9v20H4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function ServiceIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = icons[slug];
  if (!Icon) return null;
  return <>{Icon({ className })}</>;
}
