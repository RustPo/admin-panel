import { useMutation } from '@tanstack/react-query';
import { login } from '@/shared/api/auth/auth-api';
import { setAccessToken } from '@/shared/utils/auth';

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAccessToken(data.access_token);
    },
  });
};
