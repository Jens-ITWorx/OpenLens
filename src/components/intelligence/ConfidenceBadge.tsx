import React from 'react';
import { cn } from '@/lib/utils';

interface ConfidenceBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ConfidenceBadge = ({ score, size = 'md', className }: ConfidenceBadgeProps) => {
  const getColor = (s: number) => {
    if (s >= 80) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (s >= 60) return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm font-bold'
  };

  return (
    <div className={cn(
      "inline-flex items-center font-semibold rounded-full border transition-colors",
      getColor(score),
      sizes[size],
      className
    )}>
      <span className="mr-1 opacity-70">Confidence:</span>
      {score}%
    </div>
  );
};

export default ConfidenceBadge;