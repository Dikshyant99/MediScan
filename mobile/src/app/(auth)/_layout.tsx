import { Stack } from 'expo-router';

import { Brand } from '@/constants/brand';

export const unstable_settings = {
  initialRouteName: 'login',
};

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Brand.background } }} />;
}
