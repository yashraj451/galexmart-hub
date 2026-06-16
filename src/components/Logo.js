import React from 'react';

// Placeholder logo built from brand tokens (navy + pink hub mark).
// Swap with <img src="/images/logo.png" .../> once the real logo is added —
// see /public/images/README.txt for instructions.
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
      <rect width="56" height="56" rx="14" fill="#0E1525" />
      <path
        d="M28 11L13 19.5V36.5L28 45L43 36.5V19.5L28 11Z"
        stroke="#FF3E8D"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="28" cy="28" r="5.5" fill="#FF3E8D" />
      <line x1="28" y1="28" x2="28" y2="14.5" stroke="#FF3E8D" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="28" y1="28" x2="40" y2="34.5" stroke="#FF3E8D" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      <line x1="28" y1="28" x2="16" y2="34.5" stroke="#FF3E8D" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export default function Logo({ className = '', dark = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8 shrink-0" />
      <span className={`font-display font-semibold text-[19px] tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        GALEX<span className="text-brand">MART</span>
      </span>
    </span>
  );
}
