import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AuthUser } from '@/services/auth-service';

import { zustandStorage } from './storage';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
};

// TODO: when the real API is wired, keep the token in expo-secure-store
// instead of AsyncStorage.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      login: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'mediscan-auth',
      storage: zustandStorage,
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

/** Selector: is someone logged in? */
export const selectIsLoggedIn = (state: AuthState) => state.token !== null;
