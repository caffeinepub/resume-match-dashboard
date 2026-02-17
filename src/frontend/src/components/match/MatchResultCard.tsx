// Hoverable card for match results
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScoreBadge } from './ScoreBadge';
import { ScoreProgress } from './ScoreProgress';
import type { MatchResult } from '../../types/match';

interface MatchResultCardProps {
  result: MatchResult;
}

export const MatchResultCard: React.FC<MatchResultCardProps> = ({ result }) => {
  return (
    <Card className="transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-base">Resume ID: {result.resume_id}</CardTitle>
          <ScoreBadge score={result.score} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScoreProgress score={result.score} />
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Explanation</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
        </div>
      </CardContent>
    </Card>
  );
};
