import { type ComponentRef, type Ref, useId } from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { MAX_NAME_LENGTH } from '@/features/outfits/outfit';

type NameFieldProps = {
  value: string;
  onChange: (name: string) => void;
  onSubmit: () => void;
  error?: string;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export function NameField({ value, onChange, onSubmit, error, ref }: NameFieldProps) {
  const errorId = useId();
  // Ties the message to the field, so it is read out again on returning to it.
  const errorProps = error
    ? Platform.select({
        web: { 'aria-invalid': true, 'aria-describedby': errorId },
        default: { accessibilityHint: error },
      })
    : undefined;

  return (
    <View style={styles.field}>
      <AppText variant="label" aria-hidden>
        Outfit name
      </AppText>
      <TextInput
        ref={ref}
        {...errorProps}
        aria-label="Outfit name"
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        maxLength={MAX_NAME_LENGTH}
        placeholder="Sunday coffee"
        placeholderTextColor={Colors.muted}
        returnKeyType="done"
        autoComplete="off"
        style={[styles.input, error && styles.inputError]}
      />
      {error && (
        <AppText id={errorId} variant="label" role="alert">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  input: {
    minHeight: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.sage,
    borderRadius: Radius.md,
    backgroundColor: Colors.paper,
    color: Colors.charcoal,
    fontFamily: Fonts.body,
    // Below 16, Safari on iPhone zooms the page when the field is focused.
    fontSize: 16,
  },
  inputError: { borderWidth: 2, borderColor: Colors.forest },
});
