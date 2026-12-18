import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { createJSONStorage } from 'zustand/middleware';

/**
 * Shared storage adapter for all persisted zustand stores.
 * It saves store data as JSON text inside the phone's AsyncStorage.
 * Every store that needs to "remember" something uses this.
 */
export const zustandStorage = createJSONStorage(() => AsyncStorage);

/**
 * The parts of a persisted store that this hook needs.
 * (Any store created with zustand's `persist` has these.)
 */
type PersistedStore = {
  persist: {
    // returns true if saved data has already been loaded
    hasHydrated: () => boolean;
    // runs `fn` when loading finishes; returns a function to stop listening
    onFinishHydration: (fn: () => void) => () => void;
  };
};

/**
 * Hook: returns true once a persisted store has finished
 * loading its saved data from the phone's storage.
 *
 * Usage: const ready = useHasHydrated(useOnboardingStore);
 */
export function useHasHydrated(store: PersistedStore) {
  // Start with the current status (it might already be loaded)
  const [hydrated, setHydrated] = useState(() => store.persist.hasHydrated());

  useEffect(() => {
    // Listen for the moment loading finishes
    const unsubscribe = store.persist.onFinishHydration(() => setHydrated(true));

    // Check again in case it finished before we started listening
    setHydrated(store.persist.hasHydrated());

    // Cleanup: stop listening when the component goes away
    return unsubscribe;
  }, [store]);

  return hydrated;
}