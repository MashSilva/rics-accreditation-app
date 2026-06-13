export default function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#0b63a6" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" rx="16" fill="url(#g1)" />
      <g transform="translate(40,40)" fill="#fff" opacity="0.9">
        <rect x="0" y="0" width="220" height="28" rx="6" fill="#ffffff" opacity="0.6" />
        <rect x="0" y="46" width="520" height="12" rx="6" fill="#ffffff" opacity="0.06" />
        <rect x="0" y="70" width="520" height="12" rx="6" fill="#ffffff" opacity="0.06" />
        <rect x="0" y="94" width="360" height="12" rx="6" fill="#ffffff" opacity="0.06" />
      </g>
    </svg>
  );
}
