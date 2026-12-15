import { ActivityIndicator, Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { Brand, BrandFonts, Radius } from '@/constants/brand';

type ButtonProps = Omit<PressableProps, 'children'> & {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
};

export function Button({ title, variant = 'primary', loading = false, disabled, style, ...rest }: ButtonProps) {
  const isDisabled = disabled || loading;
  const textColor = variant === 'primary' ? '#FFFFFF' : variant === 'ghost' ? Brand.tealDark : Brand.navy;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={(state) => [
        styles.base,
        styles[variant],
        state.pressed && styles.pressed,
        isDisabled && styles.disabled,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.label, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    borderRadius: Radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primary: { backgroundColor: Brand.tealDark },
  secondary: { backgroundColor: Brand.surface, borderWidth: 1.5, borderColor: Brand.inputBorder },
  ghost: { backgroundColor: 'transparent', minHeight: 44 },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.6 },
  label: { fontFamily: BrandFonts.extraBold, fontSize: 16 },
});
