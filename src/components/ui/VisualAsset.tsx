import React, { useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  LineChart,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CareerDomain } from '../../types/careerpilot';

interface VisualAssetProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  glyph?: CareerDomain['accentGlyph'];
  className?: string;
}

const GLYPH_MAP: Record<CareerDomain['accentGlyph'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  smartphone: Smartphone,
  check: CheckCircle2,
  brain: Brain,
  sparkles: Sparkles,
  chart: LineChart,
  shield: ShieldCheck,
  cloud: Cloud,
  network: Network,
  compass: Compass,
};

export function VisualAsset({
  src,
  alt,
  fallbackTitle,
  glyph = 'compass',
  className = 'w-full h-44',
}: VisualAssetProps) {
  const [hasError, setHasError] = useState(false);
  const Icon = GLYPH_MAP[glyph];

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 border border-slate-200/80 rounded-lg flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`grid-${glyph}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${glyph})`} />
        </svg>
        <div className="relative z-10 w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#172554] mb-2">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="relative z-10 text-xs font-medium text-slate-600 max-w-[18ch] truncate">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover rounded-lg bg-slate-100 ${className}`}
    />
  );
}
