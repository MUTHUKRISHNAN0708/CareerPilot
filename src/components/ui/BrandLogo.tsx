import React from 'react';

interface BrandLogoProps {
  onClick?: () => void;
  inverted?: boolean;
}

export function BrandLogo({ onClick, inverted = false }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="7"
          fill={inverted ? '#FFFFFF' : '#172554'}
        />
        <path
          d="M14 6.5L19.5 19.5L14 16.5L8.5 19.5L14 6.5Z"
          fill={inverted ? '#172554' : '#4F46E5'}
        />
        <path
          d="M14 6.5L14 16.5L19.5 19.5L14 6.5Z"
          fill={inverted ? '#4F46E5' : '#FFFFFF'}
          fillOpacity="0.92"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#172554]'
        }`}
      >
        CareerPilot
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] rounded-md cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return content;
}
