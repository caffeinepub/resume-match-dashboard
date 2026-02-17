// Jobs page composing create form and list
import React from 'react';
import { CreateJobForm } from '../../components/jobs/CreateJobForm';
import { JobsList } from '../../components/jobs/JobsList';

export const JobsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Jobs</h1>
        <p className="text-muted-foreground">Manage your job postings</p>
      </div>

      <CreateJobForm />

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">All Jobs</h2>
        <JobsList />
      </div>
    </div>
  );
};
