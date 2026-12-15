import {
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/manrope';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppSplash } from '@/components/app-splash';
import { Brand } from '@/constants/brand';
import { selectIsLoggedIn, useAuthStore } from '@/store/auth-store';
import { useOnboardingStore } from '@/store/onboarding-store';
import { useHasHydrated } from '@/store/storage';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });
  const onboardingHydrated = useHasHydrated(useOnboardingStore);
  const authHydrated = useHasHydrated(useAuthStore);
  const [splashDone, setSplashDone] = useState(false);

  const hasCompletedOnboarding = useOnboardingStore((s) => s.hasCompletedOnboarding);
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  const ready = (fontsLoaded || !!fontError) && onboardingHydrated && authHydrated;
  const handleSplashFinish = useCallback(() => setSplashDone(true), []);

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: Brand.background }}>
        <StatusBar style={splashDone ? 'dark' : 'light'} />
        {ready && (
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Brand.background } }}>
            {/* First launch: onboarding */}
            <Stack.Protected guard={!hasCompletedOnboarding && !isLoggedIn}>
              <Stack.Screen name="(onboarding)" />
            </Stack.Protected>
            {/* Onboarded but signed out: log in / create account */}
            <Stack.Protected guard={hasCompletedOnboarding && !isLoggedIn}>
              <Stack.Screen name="(auth)" />
            </Stack.Protected>
            {/* Signed in: the app */}
            <Stack.Protected guard={isLoggedIn}>
              <Stack.Screen name="(app)" />
            </Stack.Protected>
          </Stack>
        )}
        {!splashDone && <AppSplash ready={ready} onFinish={handleSplashFinish} />}
      </View>
    </SafeAreaProvider>
  );
}
