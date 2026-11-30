import { Text, View, StyleSheet } from 'react-native';

import { COLORS } from '../constants/colors';

type MessageProps = {
  text: string;
  variant?: 'default' | 'error' | 'success';
};

const textColors = {
  default: COLORS.textSecondary,
  error: COLORS.danger,
  success: COLORS.success,
};

export default function Message({ text, variant = 'default' }: MessageProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: textColors[variant] }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  text: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
