// Auth-focused API wrappers
import { axiosClient } from './axiosClient';
import type { AuthResponse, LoginCredentials, RegisterCredentials, AuthUser } from '../../types/auth';

export const authApi = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>('/users/register', credentials);
    return response;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>('/users/login', credentials);
    return response;
  },

  me: async (): Promise<AuthUser> => {
    const response = await axiosClient.get<AuthUser>('/users/me');
    return response;
  },
};
