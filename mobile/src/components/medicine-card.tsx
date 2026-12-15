import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PillIcon } from '@/components/icons';
import { Brand, BrandFonts } from '@/constants/brand';
import { memberById, type Medicine } from '@/data/mock-cabinet';
import { expiryLine, expiryStatus, statusLabel, type ExpiryStatus } from '@/lib/expiry';

export const STATUS_STYLES: Record<
  ExpiryStatus,
  { card: { backgroundColor: string; borderColor: string }; pill: { backgroundColor: string; color: string } }
> = {
  expired: {
    card: { backgroundColor: '#FDE6E1', borderColor: '#EFA896' },
    pill: { backgroundColor: '#9F1F1F', color: '#FFFFFF' },
  },
  soon: {
    card: { backgroundColor: '#FFF3DC', borderColor: '#F4C978' },
    pill: { backgroundColor: '#8A4B00', color: '#FFFFFF' },
  },
  ok: {
    card: { backgroundColor: Brand.surface, borderColor: Brand.border },
    pill: { backgroundColor: '#E6F6F4', color: '#0B5E57' },
  },
};

type MedicineCardProps = {
  medicine: Medicine;
  onPress?: () => void;
  /** Hide the member name, e.g. when the list is already filtered to one person. */
  showMember?: boolean;
};

export function MedicineCard({ medicine, onPress, showMember = true }: MedicineCardProps) {
  const status = expiryStatus(medicine.expiresOn);
  const look = STATUS_STYLES[status];
  const member = memberById(medicine.memberId);
  const subtitle = [showMember ? member?.name : null, expiryLine(medicine.expiresOn)].filter(Boolean).join(' · ');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${medicine.name} ${medicine.strength}, ${subtitle}`}
      style={({ pressed }) => [styles.card, look.card, pressed && styles.pressed]}>
      <View style={styles.icon}>
        <PillIcon color={Brand.tealDark} />
      </View>
      <View style={styles.text}>
        <Text style={styles.name} numberOfLines={1}>
          {medicine.name} {medicine.strength}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      <Text style={[styles.pill, look.pill]}>{statusLabel(medicine.expiresOn)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  pressed: { opacity: 0.85 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E6F6F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
  name: { fontFamily: BrandFonts.extraBold, fontSize: 15, color: Brand.text },
  sub: { marginTop: 2, fontFamily: BrandFonts.medium, fontSize: 13, color: Brand.textMuted },
  pill: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: 'hidden',
  },
});
