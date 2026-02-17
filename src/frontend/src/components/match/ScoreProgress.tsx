// Animated progress indicator for match score
import React, { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';

interface ScoreProgressProps {
  score: number;
}

export const ScoreProgress: React.FC<ScoreProgressProps> = ({ score }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Match Score</span>
        <span className="font-semibold">{score}%</span>
      </div>
      <Progress value={animatedScore} className="h-2 transition-all duration-1000 ease-out" />
    </div>
  );
};
