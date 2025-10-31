import { APP_ROUTES } from '@/core/routes';
import type { RouteObject } from 'react-router-dom';

export const authRoutes: RouteObject[] = [
  {
    path: APP_ROUTES.LOGIN,
    lazy: async () => {
      const { LoginPage: AuthPage } = await import(
        './_pages/login-page/login-page'
      );
      return { Component: AuthPage };
    },
  },
];
