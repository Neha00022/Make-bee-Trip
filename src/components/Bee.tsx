interface BeeProps {
  className?: string;
  size?: number;
}

export const Bee = ({ className = "", size = 32 }: BeeProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Wings */}
    <ellipse cx="22" cy="22" rx="11" ry="7" fill="white" fillOpacity="0.85" stroke="hsl(30 25% 8%)" strokeWidth="1.5" className="origin-bottom animate-wing-flap" />
    <ellipse cx="42" cy="22" rx="11" ry="7" fill="white" fillOpacity="0.85" stroke="hsl(30 25% 8%)" strokeWidth="1.5" className="origin-bottom animate-wing-flap" />
    {/* Body */}
    <ellipse cx="32" cy="36" rx="14" ry="18" fill="hsl(43 100% 50%)" stroke="hsl(30 25% 8%)" strokeWidth="2" />
    {/* Stripes */}
    <path d="M20 32 Q32 36 44 32" stroke="hsl(30 25% 8%)" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M19 42 Q32 46 45 42" stroke="hsl(30 25% 8%)" strokeWidth="3" fill="none" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="27" cy="26" r="1.5" fill="hsl(30 25% 8%)" />
    <circle cx="37" cy="26" r="1.5" fill="hsl(30 25% 8%)" />
    {/* Antennae */}
    <path d="M28 18 Q26 12 24 10" stroke="hsl(30 25% 8%)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M36 18 Q38 12 40 10" stroke="hsl(30 25% 8%)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <circle cx="24" cy="10" r="1.5" fill="hsl(30 25% 8%)" />
    <circle cx="40" cy="10" r="1.5" fill="hsl(30 25% 8%)" />
  </svg>
);
