// Matching page with job selector and results
import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { jobsApi } from '../../lib/api';
import { normalizeApiError } from '../../lib/errors/normalizeApiError';
import { toast } from 'sonner';
import { JobSelector } from '../../components/match/JobSelector';
import { MatchResultCard } from '../../components/match/MatchResultCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingButton } from '../../components/common/LoadingButton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { GitCompare } from 'lucide-react';
import type { MatchResult } from '../../types/match';

export const MatchingPage: React.FC = () => {
  const [selectedJobId, setSelectedJobId] = useState('');
  const [results, setResults] = useState<MatchResult[]>([]);

  const matchMutation = useMutation({
    mutationFn: (jobId: string) => jobsApi.matchWithExplanation(jobId),
    onSuccess: (data) => {
      const sortedResults = [...(data.matches || [])].sort((a, b) => b.score - a.score);
      setResults(sortedResults);
      toast.success(`Found ${sortedResults.length} matching resumes`);
    },
    onError: (error) => {
      const normalized = normalizeApiError(error);
      toast.error(normalized.message);
    },
  });

  const handleMatch = () => {
    if (!selectedJobId) {
      toast.error('Please select a job');
      return;
    }
    matchMutation.mutate(selectedJobId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Match Resumes</h1>
        <p className="text-muted-foreground">Find the best candidates for your job postings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Job</CardTitle>
          <CardDescription>Choose a job to match against uploaded resumes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <JobSelector
            value={selectedJobId}
            onChange={setSelectedJobId}
            disabled={matchMutation.isPending}
          />
          <LoadingButton
            onClick={handleMatch}
            isLoading={matchMutation.isPending}
            loadingText="Matching..."
            disabled={!selectedJobId}
            className="w-full"
          >
            <GitCompare className="mr-2 h-4 w-4" />
            Match Resumes
          </LoadingButton>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Match Results ({results.length} {results.length === 1 ? 'resume' : 'resumes'})
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((result, index) => (
              <MatchResultCard key={`${result.resume_id}-${index}`} result={result} />
            ))}
          </div>
        </div>
      )}

      {matchMutation.isSuccess && results.length === 0 && (
        <Alert>
          <AlertDescription>No matching resumes found for this job.</AlertDescription>
        </Alert>
      )}
    </div>
  );
};
