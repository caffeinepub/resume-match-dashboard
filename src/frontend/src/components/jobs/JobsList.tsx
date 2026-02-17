// Jobs list with loading and empty states
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { jobsApi } from '../../lib/api';
import { queryKeys } from '../../lib/query/queryKeys';
import { JobCard } from './JobCard';
import { Spinner } from '../common/Spinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export const JobsList: React.FC = () => {
  const { data: jobs, isLoading, error } = useQuery({
    queryKey: queryKeys.jobs.all,
    queryFn: jobsApi.list,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Failed to load jobs. Please try again.</AlertDescription>
      </Alert>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <Alert>
        <AlertDescription>No jobs found. Create your first job posting above.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};
