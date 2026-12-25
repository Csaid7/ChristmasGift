import { Modal, ScrollView, StyleSheet, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Button } from './button';

type DialogProps = {
  visible: boolean;
  title: string;
  message: string;
  dismissLabel: string;
  onDismiss: () => void;
  /** Turns the notice into a question. */
  confirm?: { label: string; onPress: () => void };
};

/** A message to dismiss or, with `confirm`, a choice to make. */
export function Dialog({ visible, title, message, dismissLabel, onDismiss, confirm }: DialogProps) {
  return (
    <Modal visible={visible} transparent aria-label={title} onRequestClose={onDismiss}>
      <View style={styles.scrim}>
        <ScrollView style={styles.card} contentContainerStyle={styles.content}>
          <AppText variant="subtitle" role="heading">
            {title}
          </AppText>
          <AppText style={styles.message}>{message}</AppText>
          <View style={styles.actions}>
            {confirm && <Button {...confirm} />}
            <Button
              label={dismissLabel}
              onPress={onDismiss}
              variant={confirm ? 'secondary' : 'primary'}
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.scrim,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    flexGrow: 0,
    borderRadius: Radius.lg,
    backgroundColor: Colors.cream,
  },
  content: { padding: Spacing.lg },
  message: { marginTop: 12, marginBottom: Spacing.lg },
  actions: { gap: 12 },
});
