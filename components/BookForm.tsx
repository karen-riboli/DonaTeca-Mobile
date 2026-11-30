import { useRef, useState } from 'react';

import { Text, TextInput, View, Pressable, StyleSheet } from 'react-native';

import { Checkbox } from 'expo-checkbox';

import { COLORS } from '../constants/colors';

type BookFormProps = {
  formTitle: string;
  title: string;
  onChangeTitle: (title: string) => void;
  author: string;
  onChangeAuthor: (author: string) => void;
  isRead: boolean;
  onChangeIsRead: (isRead: boolean) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  submitLabel: string;
};

export default function BookForm({
  formTitle,
  title,
  onChangeTitle,
  author,
  onChangeAuthor,
  isRead,
  onChangeIsRead,
  onSubmit,
  isSubmitting,
  submitLabel,
}: BookFormProps) {
  const [titleTouched, setTitleTouched] = useState(false);
  const [authorTouched, setAuthorTouched] = useState(false);

  const authorInputRef = useRef<TextInput>(null);

  function handleToggleRead() {
    onChangeIsRead(!isRead);
  }

  const isSubmitDisabled = !title.trim() || !author.trim() || isSubmitting;

  function handleSubmit() {
    if (!isSubmitDisabled) {
      onSubmit();
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{formTitle}</Text>
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeTitle}
          onBlur={() => setTitleTouched(true)}
          value={title}
          placeholder="O Pequeno Príncipe"
          placeholderTextColor={COLORS.placeholder}
          autoCapitalize="words"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => authorInputRef.current?.focus()}
        />
        {titleTouched && !title.trim() && (
          <Text style={styles.errorText}>Título é obrigatório</Text>
        )}
      </View>
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Autor</Text>
        <TextInput
          ref={authorInputRef}
          style={styles.input}
          onChangeText={onChangeAuthor}
          onBlur={() => setAuthorTouched(true)}
          value={author}
          placeholder="Antoine de Saint-Exupéry"
          placeholderTextColor={COLORS.placeholder}
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />
        {authorTouched && !author.trim() && (
          <Text style={styles.errorText}>Autor é obrigatório</Text>
        )}
      </View>
      <Pressable style={styles.readContainer} onPress={handleToggleRead}>
        <Checkbox
          value={isRead}
          onValueChange={() => {}}
          pointerEvents="none"
        />
        <Text style={styles.readLabel}>Já li este livro</Text>
      </Pressable>
      <Pressable
        onPress={handleSubmit}
        disabled={isSubmitDisabled}
        style={({ pressed }) => [
          styles.submitButton,
          isSubmitDisabled && styles.submitButtonDisabled,
          pressed && !isSubmitDisabled && styles.submitButtonPressed,
        ]}>
        <Text
          style={[
            styles.submitButtonText,
            isSubmitDisabled && styles.submitButtonTextDisabled,
          ]}>
          {isSubmitting ? 'Salvando...' : submitLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 24,
  },

  fieldGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  errorText: {
    color: COLORS.danger,
    marginTop: 4,
    fontSize: 12,
  },

  readContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },

  readLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },

  submitButtonPressed: {
    opacity: 0.85,
  },

  submitButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  submitButtonDisabled: {
    backgroundColor: COLORS.gray400,
  },

  submitButtonTextDisabled: {
    color: COLORS.gray700,
  },
});
