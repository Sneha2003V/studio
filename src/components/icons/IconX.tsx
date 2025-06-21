import React from 'react';

export function IconX({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      stroke="currentColor"
      strokeWidth="10"
      strokeLinecap="round"
      fill="none"
      aria-hidden="true"
    >
      <line x1="10" y1="10" x2="90" y2="90" />
      <line x1="90" y1="10" x2="10" y2="90" />
    </svg>
  );
}
