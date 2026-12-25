import { Modal, ScrollView, StyleSheet, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Button } from './button';

type NoticeDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  dismissLabel: string;
  onDismiss: () => void;
};

export function NoticeDialog({ visible, title, message, dismissLabel, onDismiss }: NoticeDialogProps) {
  return (
    <Modal visible={visible} transparent aria-label={title} onRequestClose={onDismiss}>
      <View style={styles.scrim}>
        <ScrollView style={styles.card} contentContainerStyle={styles.content}>
          <AppText variant="subtitle" role="heading">
            {title}
          </AppText>
          <AppText style={styles.message}>{message}</AppText>
          <Button label={dismissLabel} onPress={onDismiss} />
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
});
