import type { LoginValues, RegisterValues } from '@/lib/validation/auth';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthResponse = {
  user: AuthUser;
  token: string;
};

/**
 * MOCK auth service.
 * Until the backend API is wired, any valid form logs in. Replace the bodies
 * below with real requests (e.g. POST /auth/login, POST /auth/register) and
 * keep the same return types so the screens don't need to change.
 */
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function nameFromEmail(email: string) {
  const local = email.split('@')[0] ?? 'there';
  return local.charAt(0).toUpperCase() + local.slice(1);
}

export const authService = {
  async login({ email }: LoginValues): Promise<AuthResponse> {
    await wait(700);
    return {
      user: { id: 'mock-user', name: nameFromEmail(email), email },
      token: 'mock-token',
    };
  },

  async register({ fullName, email }: RegisterValues): Promise<AuthResponse> {
    await wait(900);
    return {
      user: { id: 'mock-user', name: fullName, email },
      token: 'mock-token',
    };
  },
};
