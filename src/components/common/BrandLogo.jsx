import React from 'react';

export default function BrandLogo({ dark = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 group select-none">
      <div
        className={`${iconSize} rounded-xl bg-gradient-to-br from-[#625BFF] to-[#101B2D] flex items-center justify-center shadow-sm shadow-[#625BFF]/25 transition-transform duration-300 group-hover:scale-105`}
      >
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5" aria-hidden="true">
          <path
            d="M6.5 20.5V7.5L14 14.5L21.5 7.5V20.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="6.5" r="2" fill="#A8D8FF" />
          <circle cx="6.5" cy="21" r="1.6" fill="#A8D8FF" />
          <circle cx="21.5" cy="21" r="1.6" fill="#A8D8FF" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-bold tracking-tight font-display ${
            dark ? 'text-white' : 'text-[#101B2D]'
          }`}
        >
          Nexora <span className="text-[#625BFF]">Global</span>
        </span>
      </div>
    </div>
  );
}
