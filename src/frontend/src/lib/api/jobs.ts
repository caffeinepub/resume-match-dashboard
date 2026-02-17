// Jobs API wrappers
import { axiosClient } from './axiosClient';
import type { Job, CreateJobPayload } from '../../types/jobs';
import type { MatchResponse } from '../../types/match';

export const jobsApi = {
  list: async (): Promise<Job[]> => {
    const response = await axiosClient.get<Job[]>('/jobs/');
    return response;
  },

  create: async (payload: CreateJobPayload): Promise<Job> => {
    const response = await axiosClient.post<Job>('/jobs/', {
      title: payload.title,
      description: payload.description,
      skills: payload.skills.split(',').map(s => s.trim()).filter(Boolean),
    });
    return response;
  },

  matchWithExplanation: async (jobId: string): Promise<MatchResponse> => {
    const response = await axiosClient.get<MatchResponse>(`/jobs/${jobId}/match-with-explanation`);
    return response;
  },
};
