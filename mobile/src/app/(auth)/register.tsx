import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Brand, BrandFonts } from '@/constants/brand';
import { registerSchema, type RegisterValues } from '@/lib/validation/auth';
import { authService } from '@/services/auth-service';
import { useAuthStore } from '@/store/auth-store';

export default function RegisterScreen() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const {
    control,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const submitForm = handleSubmit(async (values) => {
    try {
      const { user, token } = await authService.register(values);
      login(user, token);
    } catch {
      setError('root', { message: 'Could not create your account. Please try again.' });
    }
  });
  const onSubmit = () => {
    void submitForm();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/login'))}
            accessibilityRole="button"
            accessibilityLabel="Back to log in"
            style={styles.back}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={Brand.navy} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <Path d="M15 5l-7 7 7 7" />
            </Svg>
          </Pressable>

          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>Keep your family's medicines in one place.</Text>

          <View style={styles.form}>
            <TextField
              control={control}
              name="fullName"
              label="Full name"
              placeholder="Your name"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('email')}
            />
            <TextField
              control={control}
              name="email"
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('password')}
            />
            <TextField
              control={control}
              name="password"
              label="Password"
              placeholder="Create a password"
              password
              hint="At least 8 characters, with a letter and a number"
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
              onSubmitEditing={() => setFocus('confirmPassword')}
            />
            <TextField
              control={control}
              name="confirmPassword"
              label="Confirm password"
              placeholder="Type it again"
              password
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="go"
              onSubmitEditing={onSubmit}
            />

            {errors.root?.message && <Text style={styles.rootError}>{errors.root.message}</Text>}

            <Button title="Create account" onPress={onSubmit} loading={isSubmitting} style={styles.submit} />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/login" replace asChild>
              <Pressable accessibilityRole="link" hitSlop={8}>
                <Text style={styles.link}>Log in</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.background },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Brand.border,
    backgroundColor: Brand.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { marginTop: 20, fontFamily: BrandFonts.extraBold, fontSize: 28, letterSpacing: -0.5, color: Brand.text },
  subtitle: { marginTop: 6, fontFamily: BrandFonts.medium, fontSize: 15, color: Brand.textMuted },
  form: { marginTop: 28, gap: 16 },
  submit: { marginTop: 8 },
  link: { fontFamily: BrandFonts.extraBold, fontSize: 15, color: Brand.tealDark },
  rootError: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 14,
    color: Brand.danger,
    backgroundColor: Brand.dangerTint,
    padding: 12,
    borderRadius: 12,
  },
  footer: { marginTop: 'auto', paddingTop: 28, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontFamily: BrandFonts.medium, fontSize: 15, color: Brand.textMuted },
});
