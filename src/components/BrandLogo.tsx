import React from 'react';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ tone = 'light', compact = false }) => {
  const primaryText = tone === 'light' ? 'text-[#F5F0E8]' : 'text-[#171513]';
  const secondaryText = tone === 'light' ? 'text-[#C6A477]' : 'text-[#7A6142]';
  const ringFill = tone === 'light' ? 'rgba(245, 240, 232, 0.06)' : 'rgba(23, 21, 19, 0.05)';
  const ringStroke = tone === 'light' ? 'rgba(198, 164, 119, 0.35)' : 'rgba(23, 21, 19, 0.14)';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="22.5" fill={ringFill} stroke={ringStroke} strokeWidth="1" />
        <circle cx="22.5" cy="22.5" r="10.5" stroke="#C84B31" strokeWidth="3.8" />
        <path d="M29.2 29.2L36 36" stroke="#C84B31" strokeWidth="3.8" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[0.22em] uppercase ${compact ? 'text-[13px]' : 'text-[14px]'} ${primaryText}`}
        >
          Q Stand
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium tracking-[0.26em] uppercase ${secondaryText}`}
        >
          Ramen &amp; Noodles
        </span>
      </span>
    </span>
  );
};
