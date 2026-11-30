import { Text, Pressable, StyleSheet } from 'react-native';

import { COLORS } from '../constants/colors';

type BackButtonProps = {
  text: string;
  onPress: () => void;
};

export default function BackButton({ text, onPress }: BackButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    marginTop: 16,
    padding: 8,
  },

  buttonPressed: {
    opacity: 0.7,
  },

  text: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '500',
  },
});
