import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChevronRightIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Brand, BrandFonts } from '@/constants/brand';
import { MEDICINES, MEMBERS } from '@/data/mock-cabinet';
import { expiryStatus } from '@/lib/expiry';
import { useAuthStore } from '@/store/auth-store';
import { useOnboardingStore } from '@/store/onboarding-store';

/** Family tab: everyone whose medicines are in the cabinet, plus the account. */
export default function FamilyScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const resetOnboarding = useOnboardingStore((s) => s.resetOnboarding);

  const people = MEMBERS.map((member) => {
    const theirs = MEDICINES.filter((m) => m.memberId === member.id);
    return {
      member,
      count: theirs.length,
      expired: theirs.filter((m) => expiryStatus(m.expiresOn) === 'expired').length,
      soon: theirs.filter((m) => expiryStatus(m.expiresOn) === 'soon').length,
    };
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Family members
        </Text>
        <Text style={styles.subtitle}>
          {MEDICINES.length} medicines across {MEMBERS.length} people
        </Text>

        <View style={styles.list}>
          {people.map(({ member, count, expired, soon }) => (
            // TODO: open this member's medicines once that screen is built.
            <Pressable key={member.id} accessibilityRole="button" style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}>
              <View style={[styles.avatar, { backgroundColor: member.color }]}>
                <Text style={[styles.avatarText, { color: member.onColor }]}>{member.name.charAt(0)}</Text>
              </View>
              <View style={styles.cardText}>
                <Text style={styles.name}>{member.name}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.meta}>
                    {count} {count === 1 ? 'medicine' : 'medicines'}
                    {expired === 0 && soon === 0 ? ' · all in date' : ''}
                  </Text>
                  {expired > 0 && <Text style={[styles.badge, styles.badgeExpired]}>{expired} expired</Text>}
                  {soon > 0 && <Text style={[styles.badge, styles.badgeSoon]}>{soon} expiring soon</Text>}
                </View>
              </View>
              <ChevronRightIcon color={Brand.textMuted} />
            </Pressable>
          ))}

          <Pressable
            onPress={() => Alert.alert('Add member', 'Adding family members is coming next.')}
            accessibilityRole="button"
            style={styles.addButton}>
            <Text style={styles.addText}>+ Add member</Text>
          </Pressable>
        </View>

        <View style={styles.account}>
          <Text style={styles.sectionLabel}>Account</Text>
          <View style={styles.accountCard}>
            <Text style={styles.accountName}>{user?.name ?? 'You'}</Text>
            {user?.email ? <Text style={styles.meta}>{user.email}</Text> : null}
          </View>
          <Button title="Log out" variant="secondary" onPress={logout} />
          {__DEV__ && (
            <Button
              title="Log out and replay onboarding"
              variant="ghost"
              onPress={() => {
                resetOnboarding();
                logout();
              }}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 },
  title: { fontFamily: BrandFonts.extraBold, fontSize: 28, letterSpacing: -0.5, color: Brand.text },
  subtitle: { marginTop: 6, fontFamily: BrandFonts.medium, fontSize: 15, color: Brand.textMuted },
  list: { marginTop: 20, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
  },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: BrandFonts.extraBold, fontSize: 18 },
  cardText: { flex: 1 },
  name: { fontFamily: BrandFonts.extraBold, fontSize: 17, color: Brand.text },
  metaRow: { marginTop: 4, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  meta: { fontFamily: BrandFonts.medium, fontSize: 13, color: Brand.textMuted },
  badge: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    overflow: 'hidden',
  },
  badgeExpired: { backgroundColor: '#9F1F1F', color: '#FFFFFF' },
  badgeSoon: { backgroundColor: '#FFE7B8', color: '#7A4100' },
  addButton: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { fontFamily: BrandFonts.bold, fontSize: 15, color: Brand.text },
  account: { marginTop: 32, gap: 10 },
  sectionLabel: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Brand.textMuted,
  },
  accountCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
    gap: 2,
  },
  accountName: { fontFamily: BrandFonts.extraBold, fontSize: 16, color: Brand.text },
});
