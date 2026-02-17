// Job-related TypeScript interfaces
export interface Job {
  id: string;
  title: string;
  description: string;
  skills: string[];
  created_at: string;
}

export interface CreateJobPayload {
  title: string;
  description: string;
  skills: string;
}

export interface JobsListResponse {
  jobs: Job[];
}
