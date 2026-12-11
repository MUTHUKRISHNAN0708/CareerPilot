import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValueText?: boolean;
  tone?: 'indigo' | 'navy' | 'success' | 'pending';
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValueText = true,
  tone = 'indigo',
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const percent = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  const fillColors = {
    indigo: 'bg-[#4F46E5]',
    navy: 'bg-[#172554]',
    success: 'bg-[#16A34A]',
    pending: 'bg-[#F59E0B]',
  };

  return (
    <div className="w-full">
      {(label || showValueText) && (
        <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
          {label ? <span className="font-medium text-slate-700 truncate">{label}</span> : <span />}
          {showValueText && (
            <span className="font-mono tabular-nums text-slate-600 shrink-0">{percent}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
        className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
      >
        <div
          className={`h-full rounded-full transition-transform duration-200 origin-left ${fillColors[tone]}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
