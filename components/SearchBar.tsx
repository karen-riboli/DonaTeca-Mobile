import { TextInput, StyleSheet } from 'react-native';

import { COLORS } from '../constants/colors';

type SearchBarProps = {
  searchTerm: string;
  onChangeSearchTerm: (text: string) => void;
};

export default function SearchBar({
  searchTerm,
  onChangeSearchTerm,
}: SearchBarProps) {
  return (
    <TextInput
      style={styles.input}
      onChangeText={onChangeSearchTerm}
      value={searchTerm}
      placeholder="Pesquisar por título ou autor"
      placeholderTextColor={COLORS.placeholder}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
});
