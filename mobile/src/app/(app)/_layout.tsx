import { Tabs } from 'expo-router';

import { BellIcon, CabinetIcon, FamilyIcon, ScanIcon } from '@/components/icons';
import { Brand, BrandFonts } from '@/constants/brand';
import { MEDICINES } from '@/data/mock-cabinet';
import { expiryStatus } from '@/lib/expiry';

export const unstable_settings = {
  // After login the app opens on the Cabinet tab.
  initialRouteName: 'index',
};

export default function AppTabsLayout() {
  const alertCount = MEDICINES.filter((m) => expiryStatus(m.expiresOn) !== 'ok').length;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Brand.background },
        tabBarActiveTintColor: Brand.tealDark,
        tabBarInactiveTintColor: Brand.textMuted,
        tabBarLabelStyle: { fontFamily: BrandFonts.bold, fontSize: 12 },
        tabBarStyle: {
          backgroundColor: Brand.surface,
          borderTopColor: Brand.border,
          borderTopWidth: 1,
          paddingTop: 6,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Cabinet',
          tabBarIcon: ({ color }) => <CabinetIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scan',
          tabBarIcon: ({ color }) => <ScanIcon color={color} />,
          // The camera is full screen; its close button returns to the Cabinet.
          tabBarStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="family"
        options={{
          title: 'Family',
          tabBarIcon: ({ color }) => <FamilyIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color }) => <BellIcon color={color} />,
          tabBarBadge: alertCount > 0 ? alertCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: Brand.coral,
            color: Brand.navy,
            fontFamily: BrandFonts.extraBold,
            fontSize: 11,
          },
        }}
      />
    </Tabs>
  );
}
