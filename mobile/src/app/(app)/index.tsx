import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BellIcon, ChevronRightIcon, SearchIcon, WarningIcon } from '@/components/icons';
import { MedicineCard } from '@/components/medicine-card';
import { Brand, BrandFonts } from '@/constants/brand';
import { MEDICINES, MEMBERS } from '@/data/mock-cabinet';
import { expiryStatus, sortByUrgency } from '@/lib/expiry';

type Filter = 'all' | string;

/** Cabinet tab (home): every medicine in the house, most urgent first. */
export default function CabinetScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const medicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortByUrgency(
      MEDICINES.filter(
        (m) => (filter === 'all' || m.memberId === filter) && (q === '' || m.name.toLowerCase().includes(q))
      )
    );
  }, [filter, query]);

  const expired = MEDICINES.filter((m) => expiryStatus(m.expiresOn) === 'expired').length;
  const soon = MEDICINES.filter((m) => expiryStatus(m.expiresOn) === 'soon').length;
  const bannerText = [expired && `${expired} expired`, soon && `${soon} expiring soon`].filter(Boolean).join(' · ');

  const chips = [{ id: 'all', name: 'All' }, ...MEMBERS];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={medicines}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text style={styles.title} accessibilityRole="header">
                Family cabinet
              </Text>
              <Pressable
                onPress={() => router.navigate('/alerts')}
                accessibilityRole="button"
                accessibilityLabel="Expiry alerts"
                style={styles.iconButton}>
                <BellIcon color={Brand.navy} size={22} />
              </Pressable>
            </View>

            <View style={styles.search}>
              <SearchIcon color={Brand.textMuted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search medicines"
                placeholderTextColor={Brand.placeholder}
                accessibilityLabel="Search medicines"
                style={styles.searchInput}
                returnKeyType="search"
              />
            </View>

            <View style={styles.chips}>
              {chips.map((chip) => {
                const active = filter === chip.id;
                return (
                  <Pressable
                    key={chip.id}
                    onPress={() => setFilter(chip.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={[styles.chip, active && styles.chipActive]}>
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{chip.name}</Text>
                  </Pressable>
                );
              })}
            </View>

            {bannerText !== '' && (
              <Pressable
                onPress={() => router.navigate('/alerts')}
                accessibilityRole="button"
                style={({ pressed }) => [styles.banner, pressed && { opacity: 0.9 }]}>
                <WarningIcon color={Brand.coral} />
                <Text style={styles.bannerText}>{bannerText}</Text>
                <ChevronRightIcon color="#FFFFFF" />
              </Pressable>
            )}
          </View>
        }
        renderItem={({ item }) => (
          // TODO: open the medicine detail screen once it is built.
          <MedicineCard medicine={item} showMember={filter === 'all'} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>{query ? 'No matches' : 'Nothing here yet'}</Text>
            <Text style={styles.emptyBody}>
              {query ? `No medicine called "${query.trim()}".` : 'Scan a medicine to add it to the cabinet.'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  header: { paddingTop: 12, paddingBottom: 18, gap: 14 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: BrandFonts.extraBold, fontSize: 28, letterSpacing: -0.5, color: Brand.text },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
  },
  searchInput: { flex: 1, fontFamily: BrandFonts.medium, fontSize: 15, color: Brand.text, paddingVertical: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: Brand.inputBorder,
    backgroundColor: Brand.surface,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: Brand.tealDark, borderColor: Brand.tealDark },
  chipText: { fontFamily: BrandFonts.bold, fontSize: 14, color: Brand.text },
  chipTextActive: { color: '#FFFFFF' },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Brand.navy,
  },
  bannerText: { flex: 1, fontFamily: BrandFonts.bold, fontSize: 14, color: '#FFFFFF' },
  empty: { alignItems: 'center', paddingVertical: 48, gap: 6 },
  emptyTitle: { fontFamily: BrandFonts.extraBold, fontSize: 17, color: Brand.text },
  emptyBody: { fontFamily: BrandFonts.medium, fontSize: 14, color: Brand.textMuted, textAlign: 'center' },
});
