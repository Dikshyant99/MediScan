import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { Button } from '@/components/ui/button';
import { Brand, BrandFonts } from '@/constants/brand';
import { useOnboardingStore } from '@/store/onboarding-store';

type Step = {
  key: string;
  title: string;
  body: string;
  icon: (color: string) => ReactNode;
  tint: string;
  color: string;
};

const STEPS: Step[] = [
  {
    key: 'scan',
    title: 'Scan any medicine',
    body: 'Point your camera at a strip or box. MediScan reads the name, strength and expiry date for you.',
    tint: Brand.tealTint,
    color: Brand.tealDark,
    icon: (c) => (
      <Svg width={72} height={72} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <Circle cx={12} cy={13} r={3.5} />
      </Svg>
    ),
  },
  {
    key: 'family',
    title: 'One cabinet for the family',
    body: 'Keep every medicine at home in one place, sorted by who it belongs to.',
    tint: '#FFF1EE',
    color: '#B3412F',
    icon: (c) => (
      <Svg width={72} height={72} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <Circle cx={9} cy={8} r={3} />
        <Path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <Path d="M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 3 3 6" />
      </Svg>
    ),
  },
  {
    key: 'remind',
    title: 'Never miss an expiry date',
    body: 'Get reminders before medicines expire, and plain-language notes on what each one is for.',
    tint: '#E8EEF7',
    color: Brand.navy,
    icon: (c) => (
      <Svg width={72} height={72} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <Path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
        <Path d="M10 21h4" />
      </Svg>
    ),
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [index, setIndex] = useState(0);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  const isLast = index === STEPS.length - 1;

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  const goNext = () => {
    if (isLast) {
      // The root layout's guards move the user on to the login screen.
      completeOnboarding();
      return;
    }
    const next = index + 1;
    scrollRef.current?.scrollTo({ x: next * width, animated: true });
    setIndex(next);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        {!isLast ? (
          <Pressable onPress={completeOnboarding} accessibilityRole="button" hitSlop={8} style={styles.skip}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        ) : (
          <View style={styles.skip} />
        )}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        style={styles.pager}>
        {STEPS.map((step) => (
          <View key={step.key} style={[styles.page, { width }]}>
            <View style={[styles.illustration, { backgroundColor: step.tint }]}>{step.icon(step.color)}</View>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.body}>{step.body}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots} accessibilityLabel={`Step ${index + 1} of ${STEPS.length}`}>
          {STEPS.map((step, i) => (
            <View key={step.key} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <Button title={isLast ? 'Get started' : 'Next'} onPress={goNext} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 20, paddingTop: 8 },
  skip: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'flex-end' },
  skipText: { fontFamily: BrandFonts.bold, fontSize: 15, color: Brand.textMuted },
  pager: { flex: 1 },
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  illustration: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  title: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 28,
    letterSpacing: -0.5,
    color: Brand.text,
    textAlign: 'center',
  },
  body: {
    marginTop: 12,
    fontFamily: BrandFonts.medium,
    fontSize: 16,
    lineHeight: 24,
    color: Brand.textMuted,
    textAlign: 'center',
  },
  footer: { paddingHorizontal: 24, paddingBottom: 16, gap: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Brand.inputBorder },
  dotActive: { width: 24, backgroundColor: Brand.teal },
});
