import { APP_ROUTES } from '@/core/routes';
import { AuthRequestSchema, type AuthRequest } from '@/shared/api/auth/schemas';
import { useLogin } from '@/shared/hooks/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { AxiosError } from 'axios';

import './login-form.scss';

// TODO вынести филды в компонент
// TODO написать обертку с отдельными ячейками для кода OTP
export const LoginForm: React.FC = () => {
  const navigete = useNavigate();
  const { mutateAsync: login, isPending, isError, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<AuthRequest>({
    resolver: zodResolver(AuthRequestSchema),
    mode: 'onBlur',
  });

  const onSubmit = (values: AuthRequest) => {
    login(values)
      .then(() => {
        navigete(APP_ROUTES.ROOT);
      })
      .catch((err) => {
        console.error('Login failed:', err);
      });
  };

  const getError = (): string => {
    if (error instanceof AxiosError && error.response?.data?.detail) {
      return error.response.data.detail;
    }

    return '';
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="login-form">
      <div className="login-form__field">
        <label>Email</label>
        <input {...register('email')} />
        {errors.email && (
          <p className="login-form__filed-error">{errors.email.message}</p>
        )}
      </div>

      <div className="login-form__field">
        <label>Пароль</label>
        <input type="password" {...register('password')} />
        {errors.password && (
          <p className="login-form__filed-error">{errors.password.message}</p>
        )}
      </div>

      <div className="login-form__field">
        <label>OTP</label>
        <input type="string" {...register('otp')} />
        {errors.otp && (
          <p className="login-form__filed-error">{errors.otp.message}</p>
        )}
      </div>

      {isError && <p className="login-form__filed-error">{getError()}</p>}

      <button
        type="submit"
        disabled={isPending || !isValid}
        className="login-form__button"
      >
        {isPending ? 'Вход...' : 'Войти'}
      </button>
    </form>
  );
};
