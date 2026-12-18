import { create } from "zustand";
import { persist } from "zustand/middleware";

import { zustandStorage } from "./storage";

/**
 * The shape of the onboarding store:
 * one piece of data + the actions that change it.
 */
type OnboardingState = {
  // true after the user finishes (or skips) the onboarding slides
  hasCompletedOnboarding: boolean;

  // call this on the last onboarding slide
  completeOnboarding: () => void;

  // handy while developing: shows onboarding again on next launch
  resetOnboarding: () => void;
};

/**
 * Onboarding store.
 * Saved to the phone, so the user only sees onboarding once.
 */
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    // 1) the store itself: initial state + actions
    (set) => ({
      hasCompletedOnboarding: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false }),
    }),

    // 2) persist options
    {
      name: "mediscan-onboarding", // key used in AsyncStorage
      storage: zustandStorage, // our adapter from storage.ts
      // only save the data, not the functions
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
      }),
    },
  ),
);
