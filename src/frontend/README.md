# Resume Match Dashboard

A production-grade React SPA frontend for an AI-powered Resume Matching SaaS platform with Internet Computer backend connectivity.

## Features

- 🔐 JWT Authentication (register, login, auto-session restore)
- 📋 Job Management (create, list jobs)
- 📄 Resume Upload (PDF/text with multipart upload)
- 🎯 AI-Powered Matching (match resumes to jobs with explanations)
- 🌐 Internet Computer Backend Connectivity
- 🎨 Modern Dark Theme UI
- 📱 Fully Responsive Design
- ⚡ Fast & Optimized with React Query

## Tech Stack

- **React 19** with TypeScript
- **TanStack Router** for SPA routing
- **TanStack React Query** for server state management
- **Internet Computer SDK** for blockchain backend connectivity
- **Fetch API** for external API calls with JWT interceptor
- **Tailwind CSS** with shadcn/ui components
- **Sonner** for toast notifications
- **date-fns** for date formatting

## Environment Configuration

### External API Configuration

The application uses an external API for authentication, jobs, resumes, and matching functionality. Configure the base URL via the `VITE_API_BASE_URL` environment variable:

