import { useIsFocused, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CloseIcon, FlashIcon, GalleryIcon } from '@/components/icons';
import { Brand, BrandFonts } from '@/constants/brand';

/**
 * Scan tab. The layout matches the design; the live camera preview
 * (expo-camera) and the AI read-out are the next pieces to wire in.
 */
export default function ScanScreen() {
  const router = useRouter();
  // Light status bar only while this dark screen is showing.
  const isFocused = useIsFocused();
  const comingSoon = () => Alert.alert('Camera coming next', 'Scanning will be connected in the next step.');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {isFocused && <StatusBar style="light" />}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.navigate('/')}
          accessibilityRole="button"
          accessibilityLabel="Close camera"
          style={styles.roundButton}>
          <CloseIcon color="#FFFFFF" />
        </Pressable>
        <Text style={styles.title}>Scan medicine</Text>
        <Pressable onPress={comingSoon} accessibilityRole="button" accessibilityLabel="Turn on flash" style={styles.roundButton}>
          <FlashIcon color="#FFFFFF" />
        </Pressable>
      </View>

      <View style={styles.viewfinder}>
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
        <View style={styles.scanLine} />
      </View>

      <View style={styles.hints}>
        <Text style={styles.hintTitle}>Fit the strip inside the frame</Text>
        <Text style={styles.hintBody}>Keep the expiry date in view</Text>
      </View>

      <View style={styles.controls}>
        <Pressable onPress={comingSoon} accessibilityRole="button" style={styles.gallery}>
          <GalleryIcon color="#FFFFFF" />
          <Text style={styles.galleryText}>Gallery</Text>
        </Pressable>
        <Pressable onPress={comingSoon} accessibilityRole="button" accessibilityLabel="Take photo" style={styles.shutterRing}>
          <View style={styles.shutter} />
        </Pressable>
        <View style={styles.spacer} />
      </View>
    </SafeAreaView>
  );
}

const CORNER = 44;
const CORNER_WIDTH = 5;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.navy, paddingHorizontal: 20 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(248,250,252,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: BrandFonts.extraBold, fontSize: 18, color: '#FFFFFF' },
  viewfinder: {
    flex: 1,
    marginTop: 24,
    borderRadius: 24,
    backgroundColor: Brand.navyLight,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  corner: { position: 'absolute', width: CORNER, height: CORNER, borderColor: Brand.coral },
  topLeft: { top: '22%', left: 24, borderTopWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH, borderTopLeftRadius: 14 },
  topRight: { top: '22%', right: 24, borderTopWidth: CORNER_WIDTH, borderRightWidth: CORNER_WIDTH, borderTopRightRadius: 14 },
  bottomLeft: { bottom: '22%', left: 24, borderBottomWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH, borderBottomLeftRadius: 14 },
  bottomRight: {
    bottom: '22%',
    right: 24,
    borderBottomWidth: CORNER_WIDTH,
    borderRightWidth: CORNER_WIDTH,
    borderBottomRightRadius: 14,
  },
  scanLine: { marginHorizontal: 36, height: 3, borderRadius: 2, backgroundColor: Brand.coral },
  hints: { alignItems: 'center', marginTop: 20, gap: 6 },
  hintTitle: { fontFamily: BrandFonts.extraBold, fontSize: 17, color: '#FFFFFF' },
  hintBody: { fontFamily: BrandFonts.medium, fontSize: 14, color: '#CBD5E1' },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 24,
  },
  gallery: {
    width: 72,
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(248,250,252,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  galleryText: { fontFamily: BrandFonts.bold, fontSize: 13, color: '#FFFFFF' },
  shutterRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutter: { width: 62, height: 62, borderRadius: 31, backgroundColor: Brand.coral },
  spacer: { width: 72 },
});
