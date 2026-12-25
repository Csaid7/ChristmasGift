import { StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { MAX_NAME_LENGTH } from '@/features/outfits/outfit';

type NameFieldProps = {
  value: string;
  onChange: (name: string) => void;
  onSubmit: () => void;
  error?: string;
};

export function NameField({ value, onChange, onSubmit, error }: NameFieldProps) {
  return (
    <View style={styles.field}>
      <AppText variant="label" aria-hidden>
        Outfit name
      </AppText>
      <TextInput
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
      {error && <AppText variant="label" role="alert">{error}</AppText>}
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
