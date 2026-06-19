import React from 'react';

// Real Galexmart wordmark logo (replaces the old placeholder SVG mark + text).
// Image lives at /public/images/logo.png
export default function Logo({ className = '', imgClassName = 'h-9 w-auto' }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img src="/images/logo.png" alt="Galexmart" className={imgClassName} />
    </span>
  );
}
