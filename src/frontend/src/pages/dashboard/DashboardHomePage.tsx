// Dashboard landing page with overview and backend connectivity status
import React from 'react';
import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Upload, GitCompare } from 'lucide-react';
import { BackendConnectivityStatus } from '@/components/status/BackendConnectivityStatus';

export const DashboardHomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to your Resume Matching platform</p>
        </div>
        <BackendConnectivityStatus />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <Briefcase className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Manage Jobs</CardTitle>
            <CardDescription>Create and view job postings</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/jobs">
              <Button className="w-full">Go to Jobs</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Upload className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Upload Resumes</CardTitle>
            <CardDescription>Add resumes to your database</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/upload">
              <Button className="w-full">Upload Resume</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <GitCompare className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Match Resumes</CardTitle>
            <CardDescription>Find the best candidates for jobs</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/match">
              <Button className="w-full">Start Matching</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
