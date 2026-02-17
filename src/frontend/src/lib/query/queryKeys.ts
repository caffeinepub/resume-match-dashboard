// Centralized React Query keys
export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  jobs: {
    all: ['jobs'] as const,
    detail: (id: string) => ['jobs', id] as const,
    match: (id: string) => ['jobs', id, 'match'] as const,
  },
};
