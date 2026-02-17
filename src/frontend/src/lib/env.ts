// Environment configuration reader with fallback to default API URL
export const getApiBaseUrl = (): string => {
  return import.meta.env.VITE_API_BASE_URL || 'https://ai-resume-screener-gr9g.onrender.com';
};
