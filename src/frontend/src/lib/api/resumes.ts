// Resume upload API wrapper
import { axiosClient } from './axiosClient';
import type { ResumeUploadResponse } from '../../types/resume';

export const resumesApi = {
  upload: async (file: File): Promise<ResumeUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axiosClient.post<ResumeUploadResponse>('/resumes/upload', formData);
    return response;
  },
};
