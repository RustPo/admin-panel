import { createBrowserRouter, Navigate } from 'react-router-dom';

import { dashboardRoutes } from '@/features/dashboard/dashboard.routes';
import { APP_ROUTES } from '@/core/routes';
import { authRoutes } from '@/features/auth/auth.routes';
import { ProtectedRoute } from '@/shared/guards/protected-route';

export const routes = createBrowserRouter([
  {
    path: APP_ROUTES.ROOT,
    element: <Navigate to={APP_ROUTES.DASHBOARD} replace />,
  },
  {
    element: <ProtectedRoute />,
    path: APP_ROUTES.DASHBOARD,
    children: dashboardRoutes,
  },
  { path: APP_ROUTES.AUTH, children: authRoutes },
]);
