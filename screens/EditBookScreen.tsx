import { useState } from 'react';

import { View, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BookForm from '../components/BookForm';
import BackButton from '../components/BackButton';
import Message from '../components/Message';

import { updateBook } from '../services/booksApi';

import { Book } from '../types/Book';

import { COLORS } from '../constants/colors';

type EditBookScreenProps = {
  book: Book;
  onBack: () => void;
};

export default function EditBookScreen({ book, onBack }: EditBookScreenProps) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [isRead, setIsRead] = useState(book.isRead);

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    try {
      setError('');
      setIsSubmitting(true);

      await updateBook(book.id, {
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

  const hasUnsavedChanges =
    title !== book.title || author !== book.author || isRead !== book.isRead;

  function confirmDiscardChanges() {
    Alert.alert(
      'Descartar alterações?',
      'Deseja sair sem salvar as alterações?',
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
          formTitle="Editar livro"
          title={title}
          onChangeTitle={setTitle}
          author={author}
          onChangeAuthor={setAuthor}
          isRead={isRead}
          onChangeIsRead={setIsRead}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Salvar alterações"
        />
        {error && <Message text={error} variant="error" />}
        <BackButton
          text="Cancelar"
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
