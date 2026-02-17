// Reusable job creation form with validation
import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { jobsApi } from '../../lib/api';
import { queryKeys } from '../../lib/query/queryKeys';
import { normalizeApiError } from '../../lib/errors/normalizeApiError';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { LoadingButton } from '../common/LoadingButton';

export const CreateJobForm: React.FC = () => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');

  const createMutation = useMutation({
    mutationFn: jobsApi.create,
    onSuccess: () => {
      toast.success('Job created successfully!');
      queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
      // Reset form
      setTitle('');
      setDescription('');
      setSkills('');
    },
    onError: (error) => {
      const normalized = normalizeApiError(error);
      toast.error(normalized.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim() || !skills.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    createMutation.mutate({ title, description, skills });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Job</CardTitle>
        <CardDescription>Add a new job posting to match against resumes</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Job Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Senior Software Engineer"
              disabled={createMutation.isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the job role and responsibilities..."
              rows={4}
              disabled={createMutation.isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Required Skills (comma-separated)</Label>
            <Input
              id="skills"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g., React, TypeScript, Node.js"
              disabled={createMutation.isPending}
            />
          </div>

          <LoadingButton
            type="submit"
            isLoading={createMutation.isPending}
            loadingText="Creating..."
            className="w-full"
          >
            Create Job
          </LoadingButton>
        </form>
      </CardContent>
    </Card>
  );
};
