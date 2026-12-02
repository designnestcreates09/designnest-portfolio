import React from 'react';

interface DesignNestLogoProps {
  className?: string;
}

export const DesignNestLogo: React.FC<DesignNestLogoProps> = ({ className = 'h-7 w-7' }) => {
  return (
    <span
      className={`inline-flex items-center justify-center border border-white/25 bg-[#111111] p-1 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <polygon points="12,3 17,11 7,11" fill="#FF5722" />
        <circle cx="8" cy="16.5" r="3.2" fill="#F2E8DC" />
        <rect x="13" y="13.5" width="6" height="6" rx="1" fill="#FFFFFF" />
      </svg>
    </span>
  );
};
