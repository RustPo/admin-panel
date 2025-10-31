import { api } from '@/shared/api/client';
import { API_AUTH_LOGIN } from '@/shared/api/urls';
import {
  AuthResponseSchema,
  type AuthRequest,
  type AuthResponse,
} from '@/shared/api/auth/schemas';

export const login = async (body: AuthRequest): Promise<AuthResponse> => {
  const res = await api.post<AuthResponse>(API_AUTH_LOGIN, body);

  const parsed = AuthResponseSchema.safeParse(res.data);
  if (!parsed.success) {
    console.error('Invalid API response:', parsed.error);
    throw new Error('Invalid server response format');
  }
  return parsed.data;
};

export const refresh = async (): Promise<void> => {};

export const logout = async (): Promise<void> => {};
