import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Logo } from '@/components/brand/logo';
import { Brand } from '@/constants/brand';

const MIN_VISIBLE_MS = 1600;
// Must match the native splash in app.json (navy background, 140 px mark).
const LOGO_SIZE = 140;

type AppSplashProps = {
  /** True once fonts are loaded and the stores have hydrated. */
  ready: boolean;
  onFinish: () => void;
};

/**
 * Animated splash shown over the app while it starts. It begins identical to
 * the native splash, so the hand-over is seamless, then reveals the wordmark
 * and fades out once the app is ready.
 */
export function AppSplash({ ready, onFinish }: AppSplashProps) {
  const [minTimeDone, setMinTimeDone] = useState(false);
  const logoScale = useSharedValue(1);
  const textOpacity = useSharedValue(0);
  const textOffset = useSharedValue(12);
  const overlayOpacity = useSharedValue(1);

  useEffect(() => {
    logoScale.value = withTiming(0.78, { duration: 600, easing: Easing.out(Easing.cubic) });
    textOpacity.value = withDelay(250, withTiming(1, { duration: 500 }));
    textOffset.value = withDelay(250, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
    const timer = setTimeout(() => setMinTimeDone(true), MIN_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [logoScale, textOpacity, textOffset]);

  useEffect(() => {
    if (!ready || !minTimeDone) return;
    overlayOpacity.value = withTiming(0, { duration: 350 }, (finished) => {
      if (finished) scheduleOnRN(onFinish);
    });
  }, [ready, minTimeDone, overlayOpacity, onFinish]);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: overlayOpacity.value }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: logoScale.value }] }));
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textOffset.value }],
  }));

  return (
    <Animated.View style={[styles.overlay, overlayStyle]} pointerEvents="none">
      <View
        style={styles.center}
        onLayout={() => {
          SplashScreen.hideAsync().catch(() => {});
        }}>
        <Animated.View style={logoStyle}>
          <Logo size={LOGO_SIZE} variant="onDark" />
        </Animated.View>
        <Animated.View style={[styles.textBlock, textStyle]}>
          {/* System font here: Manrope may still be loading. */}
          <Text style={styles.wordmark}>
            Medi<Text style={{ color: Brand.mint }}>Scan</Text>
          </Text>
          <Text style={styles.tagline}>Know your medicines</Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Brand.navy,
    zIndex: 10,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  textBlock: { alignItems: 'center', marginTop: 4 },
  wordmark: { fontSize: 40, fontWeight: '800', letterSpacing: -1, color: '#FFFFFF' },
  tagline: { marginTop: 6, fontSize: 16, fontWeight: '500', color: '#A5B4CB' },
});
