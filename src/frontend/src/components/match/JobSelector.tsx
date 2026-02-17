// Dropdown selector for jobs
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { jobsApi } from '../../lib/api';
import { queryKeys } from '../../lib/query/queryKeys';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Spinner } from '../common/Spinner';

interface JobSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const JobSelector: React.FC<JobSelectorProps> = ({ value, onChange, disabled }) => {
  const { data: jobs, isLoading } = useQuery({
    queryKey: queryKeys.jobs.all,
    queryFn: jobsApi.list,
  });

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Label>Select Job</Label>
        <div className="flex items-center gap-2 rounded-md border border-input px-3 py-2">
          <Spinner size="sm" />
          <span className="text-sm text-muted-foreground">Loading jobs...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="job-select">Select Job</Label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger id="job-select">
          <SelectValue placeholder="Choose a job to match against" />
        </SelectTrigger>
        <SelectContent>
          {jobs?.map((job) => (
            <SelectItem key={job.id} value={job.id}>
              {job.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
