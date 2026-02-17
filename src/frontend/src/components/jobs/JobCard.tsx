// Styled job card component
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Job } from '../../types/jobs';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const formattedDate = job.created_at
    ? formatDistanceToNow(new Date(job.created_at), { addSuffix: true })
    : 'Recently';

  return (
    <Card className="transition-all hover:shadow-md hover:border-primary/50">
      <CardHeader>
        <CardTitle className="text-lg">{job.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{formattedDate}</p>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-sm text-foreground/80 line-clamp-2">{job.description}</p>
        <div className="flex flex-wrap gap-2">
          {job.skills?.map((skill, index) => (
            <Badge key={index} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
