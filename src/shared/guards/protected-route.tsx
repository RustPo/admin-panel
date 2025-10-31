import { Navigate, Outlet } from 'react-router-dom';
import { getAccessToken } from '@/shared/utils/auth';
import { APP_ROUTES } from '@/core/routes';

export const ProtectedRoute = () => {
  const token = getAccessToken();

  if (!token) {
    return <Navigate to={`/${APP_ROUTES.AUTH}/${APP_ROUTES.LOGIN}`} replace />;
  }

  return <Outlet />;
};
