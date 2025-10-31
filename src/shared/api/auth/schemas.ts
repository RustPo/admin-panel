import z from 'zod';

export const AuthRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
  otp: z.string().length(6),
});

export const AuthResponseSchema = z.object({
  access_token: z.string(),
  expires_in: z.number(),
  token_type: z.string(),
});

export type AuthRequest = z.infer<typeof AuthRequestSchema>;
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
