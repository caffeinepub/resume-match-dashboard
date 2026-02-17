// Badge component for match score thresholds
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ScoreBadgeProps {
  score: number;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score }) => {
  const getVariant = () => {
    if (score >= 80) return { label: '🟢 Top Match', className: 'bg-green-600 hover:bg-green-700' };
    if (score >= 50) return { label: '🟡 Medium Match', className: 'bg-yellow-600 hover:bg-yellow-700' };
    return { label: '🔴 Low Match', className: 'bg-red-600 hover:bg-red-700' };
  };

  const { label, className } = getVariant();

  return (
    <Badge className={cn('text-white', className)} variant="default">
      {label}
    </Badge>
  );
};
