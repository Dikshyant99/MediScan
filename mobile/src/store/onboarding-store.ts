import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { zustandStorage } from './storage';

type OnboardingState = {
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  /** Handy while developing: shows the onboarding again on next launch. */
  resetOnboarding: () => void;
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false }),
    }),
    {
      name: 'mediscan-onboarding',
      storage: zustandStorage,
      partialize: (state) => ({ hasCompletedOnboarding: state.hasCompletedOnboarding }),
    }
  )
);
