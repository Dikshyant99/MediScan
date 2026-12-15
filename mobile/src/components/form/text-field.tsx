import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Brand, BrandFonts, Radius } from '@/constants/brand';

type TextFieldProps<T extends FieldValues> = Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'> & {
  control: Control<T>;
  name: Path<T>;
  label: string;
  /** Shows a Show/Hide toggle and hides the text. */
  password?: boolean;
  hint?: string;
};

/** A labelled text input bound to react-hook-form, showing its zod error. */
export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  password = false,
  hint,
  ...inputProps
}: TextFieldProps<T>) {
  const { field, fieldState } = useController({ control, name });
  const [hidden, setHidden] = useState(password);
  const [focused, setFocused] = useState(false);
  const error = fieldState.error?.message;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, focused && styles.focused, !!error && styles.errorBorder]}>
        <TextInput
          ref={field.ref}
          value={field.value ?? ''}
          onChangeText={field.onChange}
          onBlur={() => {
            setFocused(false);
            field.onBlur();
          }}
          onFocus={() => setFocused(true)}
          secureTextEntry={hidden}
          placeholderTextColor={Brand.placeholder}
          style={styles.input}
          accessibilityLabel={label}
          {...inputProps}
        />
        {password && (
          <Pressable
            onPress={() => setHidden((value) => !value)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
            style={styles.toggle}>
            <Text style={styles.toggleText}>{hidden ? 'Show' : 'Hide'}</Text>
          </Pressable>
        )}
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { fontFamily: BrandFonts.bold, fontSize: 14, color: Brand.text },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    borderWidth: 1.5,
    borderColor: Brand.inputBorder,
    borderRadius: Radius.input,
    backgroundColor: Brand.surface,
  },
  focused: { borderColor: Brand.teal },
  errorBorder: { borderColor: Brand.danger },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: BrandFonts.medium,
    fontSize: 16,
    color: Brand.text,
  },
  toggle: { paddingHorizontal: 14, minHeight: 44, justifyContent: 'center' },
  toggleText: { fontFamily: BrandFonts.bold, fontSize: 14, color: Brand.tealDark },
  error: { fontFamily: BrandFonts.semiBold, fontSize: 13, color: Brand.danger },
  hint: { fontFamily: BrandFonts.medium, fontSize: 13, color: Brand.textMuted },
});
