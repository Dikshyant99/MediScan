import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useForm } from 'react-hook-form';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/brand/logo';
import { TextField } from '@/components/form/text-field';
import { Button } from '@/components/ui/button';
import { Brand, BrandFonts } from '@/constants/brand';
import { loginSchema, type LoginValues } from '@/lib/validation/auth';
import { authService } from '@/services/auth-service';
import { useAuthStore } from '@/store/auth-store';

export default function LoginScreen() {
  const login = useAuthStore((s) => s.login);
  const {
    control,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const submitForm = handleSubmit(async (values) => {
    try {
      const { user, token } = await authService.login(values);
      // Setting the token flips the root layout's guard into the app.
      login(user, token);
    } catch {
      setError('root', { message: 'Could not log in. Check your details and try again.' });
    }
  });
  const onSubmit = () => {
    void submitForm();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Logo size={88} />
            <Text style={styles.wordmark}>
              Medi<Text style={{ color: Brand.teal }}>Scan</Text>
            </Text>
            <Text style={styles.tagline}>Know your medicines</Text>
          </View>

          <View style={styles.form}>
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
              placeholder="Your password"
              password
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={onSubmit}
            />
            <Pressable
              onPress={() => Alert.alert('Forgot password', 'Password reset will be available once the server is connected.')}
              accessibilityRole="button"
              hitSlop={8}
              style={styles.forgot}>
              <Text style={styles.link}>Forgot password?</Text>
            </Pressable>

            {errors.root?.message && <Text style={styles.rootError}>{errors.root.message}</Text>}

            <Button title="Log in" onPress={onSubmit} loading={isSubmitting} />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>New to MediScan? </Text>
            <Link href="/register" replace asChild>
              <Pressable accessibilityRole="link" hitSlop={8}>
                <Text style={styles.link}>Create an account</Text>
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
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 48, paddingBottom: 24 },
  header: { alignItems: 'center', gap: 6 },
  wordmark: { marginTop: 8, fontFamily: BrandFonts.extraBold, fontSize: 36, letterSpacing: -1, color: Brand.text },
  tagline: { fontFamily: BrandFonts.medium, fontSize: 16, color: Brand.textMuted },
  form: { marginTop: 40, gap: 16 },
  forgot: { alignSelf: 'flex-end', minHeight: 32, justifyContent: 'center' },
  link: { fontFamily: BrandFonts.extraBold, fontSize: 15, color: Brand.tealDark },
  rootError: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 14,
    color: Brand.danger,
    backgroundColor: Brand.dangerTint,
    padding: 12,
    borderRadius: 12,
  },
  footer: { marginTop: 'auto', paddingTop: 32, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontFamily: BrandFonts.medium, fontSize: 15, color: Brand.textMuted },
});
