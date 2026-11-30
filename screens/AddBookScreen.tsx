import { useState } from 'react';

import { View, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BookForm from '../components/BookForm';
import BackButton from '../components/BackButton';
import Message from '../components/Message';

import { createBook } from '../services/booksApi';

import { COLORS } from '../constants/colors';

type AddBookScreenProps = {
  onBack: () => void;
};

export default function AddBookScreen({ onBack }: AddBookScreenProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isRead, setIsRead] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    try {
      setError('');
      setIsSubmitting(true);

      await createBook({
        title,
        author,
        isRead,
      });

      onBack();
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const hasUnsavedChanges = Boolean(title.trim() || author.trim() || isRead);

  function confirmDiscardChanges() {
    Alert.alert(
      'Descartar alterações?',
      `Deseja sair sem salvar as alterações?`,
      [
        {
          text: 'Continuar editando',
          style: 'cancel',
        },
        {
          text: 'Descartar',
          style: 'destructive',
          onPress: onBack,
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <BookForm
          formTitle="Adicionar livro"
          title={title}
          onChangeTitle={setTitle}
          author={author}
          onChangeAuthor={setAuthor}
          isRead={isRead}
          onChangeIsRead={setIsRead}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Adicionar"
        />
        {error && <Message text={error} variant="error" />}
        <BackButton
          text="← Voltar para a biblioteca"
          onPress={hasUnsavedChanges ? confirmDiscardChanges : onBack}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: 20,
  },
});
