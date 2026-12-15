import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { createJSONStorage } from 'zustand/middleware';

/** Shared AsyncStorage adapter for persisted zustand stores. */
export const zustandStorage = createJSONStorage(() => AsyncStorage);

type PersistedStore = {
  persist: {
    hasHydrated: () => boolean;
    onFinishHydration: (fn: () => void) => () => void;
  };
};

/** True once a persisted store has finished loading from storage. */
export function useHasHydrated(store: PersistedStore) {
  const [hydrated, setHydrated] = useState(() => store.persist.hasHydrated());

  useEffect(() => {
    const unsubscribe = store.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(store.persist.hasHydrated());
    return unsubscribe;
  }, [store]);

  return hydrated;
}
