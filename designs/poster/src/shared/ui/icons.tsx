type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

export function AirfryerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M8 5h16a2 2 0 0 1 2 2v14a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8V7a2 2 0 0 1 2-2z" />
      <path d="M11 14c2-3 6-3 8 0M13 18c1.5-2 4.5-2 6 0" />
      <path d="M12 29h8" />
    </svg>
  );
}

export function OvenIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <rect x="4" y="5" width="24" height="22" rx="3" />
      <path d="M4 11h24" />
      <circle cx="9" cy="8" r="0.8" fill="currentColor" />
      <circle cx="13" cy="8" r="0.8" fill="currentColor" />
      <rect x="8" y="14" width="16" height="9" rx="1.5" />
    </svg>
  );
}

export function MicrowaveIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <rect x="3" y="7" width="26" height="18" rx="3" />
      <rect x="7" y="11" width="13" height="10" rx="1.5" />
      <path d="M24 12v0M24 17v0M24 21v0" />
      <path d="M11 16c1-1.5 2-1.5 3 0s2 1.5 3 0" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 1.5l2.6 7.1 7.4.3-5.8 4.7 2 7.3L12 16.7l-6.2 4.2 2-7.3L2 8.9l7.4-.3z" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={3}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={3}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={3}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function SnowflakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.2}>
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />
      <path d="m9 4 3 2 3-2M9 20l3-2 3 2M4.2 10.6l2.9-1.7.4-3.4M19.8 13.4l-2.9 1.7-.4 3.4M4.2 13.4l2.9 1.7.4 3.4M19.8 10.6l-2.9-1.7-.4-3.4" />
    </svg>
  );
}
