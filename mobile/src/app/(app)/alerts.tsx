import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MedicineCard } from '@/components/medicine-card';
import { Brand, BrandFonts } from '@/constants/brand';
import { MEDICINES } from '@/data/mock-cabinet';
import { expiryStatus, sortByUrgency, type ExpiryStatus } from '@/lib/expiry';

const SECTIONS: { status: ExpiryStatus; title: string; color: string }[] = [
  { status: 'expired', title: 'Expired', color: '#9F1F1F' },
  { status: 'soon', title: 'Expiring soon', color: '#7A4100' },
  { status: 'ok', title: 'Later', color: Brand.textMuted },
];

const REMINDER_OPTIONS = ['30 days, 7 days and on the day', '7 days and on the day', 'On the day only'];

/** Alerts tab: medicines grouped by how soon they expire, and reminder timing. */
export default function AlertsScreen() {
  // TODO: save this choice (zustand) and schedule notifications with expo-notifications.
  const [reminder, setReminder] = useState(REMINDER_OPTIONS[0]);
  const sorted = sortByUrgency(MEDICINES);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Expiry alerts
        </Text>

        {SECTIONS.map((section) => {
          const items = sorted.filter((m) => expiryStatus(m.expiresOn) === section.status);
          if (items.length === 0) return null;
          return (
            <View key={section.status} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: section.color }]}>{section.title}</Text>
              {items.map((medicine) => (
                <MedicineCard key={medicine.id} medicine={medicine} />
              ))}
            </View>
          );
        })}

        <View style={styles.reminderCard}>
          <Text style={styles.reminderTitle}>Remind me</Text>
          {REMINDER_OPTIONS.map((option) => {
            const selected = option === reminder;
            return (
              <Pressable
                key={option}
                onPress={() => setReminder(option)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                style={[styles.option, selected && styles.optionSelected]}>
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32, gap: 22 },
  title: { fontFamily: BrandFonts.extraBold, fontSize: 28, letterSpacing: -0.5, color: Brand.text },
  section: { gap: 10 },
  sectionTitle: { fontFamily: BrandFonts.extraBold, fontSize: 13, letterSpacing: 0.6, textTransform: 'uppercase' },
  reminderCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
    gap: 8,
  },
  reminderTitle: { fontFamily: BrandFonts.extraBold, fontSize: 15, color: Brand.text, marginBottom: 2 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Brand.border,
  },
  optionSelected: { borderColor: Brand.teal, backgroundColor: Brand.tealTint },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Brand.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: Brand.tealDark },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Brand.tealDark },
  optionText: { flex: 1, fontFamily: BrandFonts.semiBold, fontSize: 15, color: Brand.text },
});
