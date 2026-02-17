// SPA routing with public and protected routes using TanStack Router
import React from 'react';
import { Router, Route, RootRoute, RouterProvider, Navigate } from '@tanstack/react-router';
import { ProtectedRoute } from './ProtectedRoute';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { DashboardHomePage } from '../pages/dashboard/DashboardHomePage';
import { JobsPage } from '../pages/jobs/JobsPage';
import { UploadResumePage } from '../pages/resume/UploadResumePage';
import { MatchingPage } from '../pages/match/MatchingPage';

// Root route - no component, just a container
const rootRoute = new RootRoute();

// Index route - redirects to dashboard
const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <Navigate to="/dashboard" replace />,
});

// Public routes
const loginRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const registerRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: RegisterPage,
});

// Protected routes - each is a top-level route with protection wrapper
const dashboardRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  ),
});

const dashboardIndexRoute = new Route({
  getParentRoute: () => dashboardRoute,
  path: '/',
  component: DashboardHomePage,
});

const jobsRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/jobs',
  component: () => (
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  ),
});

const jobsIndexRoute = new Route({
  getParentRoute: () => jobsRoute,
  path: '/',
  component: JobsPage,
});

const uploadRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/upload',
  component: () => (
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  ),
});

const uploadIndexRoute = new Route({
  getParentRoute: () => uploadRoute,
  path: '/',
  component: UploadResumePage,
});

const matchRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/match',
  component: () => (
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  ),
});

const matchIndexRoute = new Route({
  getParentRoute: () => matchRoute,
  path: '/',
  component: MatchingPage,
});

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardRoute.addChildren([dashboardIndexRoute]),
  jobsRoute.addChildren([jobsIndexRoute]),
  uploadRoute.addChildren([uploadIndexRoute]),
  matchRoute.addChildren([matchIndexRoute]),
]);

// Create router
const router = new Router({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};
