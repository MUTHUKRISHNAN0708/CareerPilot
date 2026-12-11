import React from 'react';

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

export function SurfaceCard({
  children,
  className = '',
  padding = 'md',
  hoverable = false,
}: SurfaceCardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl ${paddings[padding]} ${
        hoverable ? 'transition-colors duration-150 hover:border-slate-300' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
