// Centralized API error normalization for user-friendly messages
export interface NormalizedError {
  message: string;
  status?: number;
}

interface ApiError {
  response?: {
    status: number;
    data?: {
      message?: string;
      error?: string;
    };
  };
  request?: unknown;
  message?: string;
}

export function normalizeApiError(error: unknown): NormalizedError {
  const apiError = error as ApiError;
  
  if (apiError.response) {
    // Server responded with error status
    const message = apiError.response.data?.message || apiError.response.data?.error || apiError.message || 'An error occurred';
    return {
      message: typeof message === 'string' ? message : 'An error occurred',
      status: apiError.response.status,
    };
  } else if (apiError.request) {
    // Request made but no response
    return {
      message: 'Network error. Please check your connection.',
    };
  }
  
  if (error instanceof Error) {
    return { message: error.message };
  }
  
  return { message: 'An unexpected error occurred' };
}
