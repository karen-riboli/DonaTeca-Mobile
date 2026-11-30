import { useState, useEffect } from 'react';

import {
  Text,
  View,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaterialIcons } from '@expo/vector-icons';

import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import Message from '../components/Message';

import { getBooks, updateBook, deleteBook } from '../services/booksApi';

import { Book } from '../types/Book';

import { COLORS } from '../constants/colors';
import { filterBooks } from '../utils/filterBooks';

type HomeScreenProps = {
  onAddBook: () => void;
  onEditBook: (book: Book) => void;
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Ocorreu um erro inesperado';
}

export default function HomeScreen({ onAddBook, onEditBook }: HomeScreenProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [updatingIds, setUpdatingIds] = useState(new Set<number>());
  const [deletingIds, setDeletingIds] = useState(new Set<number>());

  async function fetchBooks() {
    const booksData = await getBooks();
    setBooks(booksData);
  }

  function showActionError(error: unknown) {
    setActionError(getErrorMessage(error));

    setTimeout(() => {
      setActionError(null);
    }, 3000);
  }

  async function handleRefresh() {
    try {
      setIsRefreshing(true);
      setLoadingError(null);
      setActionError(null);

      await fetchBooks();
    } catch (error) {
      setLoadingError(getErrorMessage(error));
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleToggleRead(book: Book) {
    try {
      setActionError(null);
      setUpdatingIds((prev) => new Set(prev).add(book.id));

      const updatedBook = await updateBook(book.id, { isRead: !book.isRead });

      setBooks((prev) =>
        prev.map((currentBook) =>
          currentBook.id === updatedBook.id ? updatedBook : currentBook
        )
      );
    } catch (error) {
      showActionError(error);
    } finally {
      setUpdatingIds((prev) => {
        const next = new Set(prev);
        next.delete(book.id);
        return next;
      });
    }
  }

  async function handleDelete(id: number) {
    try {
      setActionError(null);
      setDeletingIds((prev) => new Set(prev).add(id));

      await deleteBook(id);

      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (error) {
      showActionError(error);
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  function confirmDeleteBook(book: Book) {
    Alert.alert('Aviso', `Deseja excluir "${book.title}" da sua biblioteca?`, [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => handleDelete(book.id),
      },
    ]);
  }

  useEffect(() => {
    async function loadBooks() {
      try {
        setLoadingError(null);
        await fetchBooks();
      } catch (error) {
        setLoadingError(getErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    }
    loadBooks();
  }, []);

  const filteredBooks = filterBooks(books, searchTerm);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>📚 DonaTeca</Text>
        <Text style={styles.subtitle}>Gerencie sua coleção de livros</Text>
      </View>

      <SearchBar searchTerm={searchTerm} onChangeSearchTerm={setSearchTerm} />

      {loadingError && books.length > 0 && (
        <Message
          text={`Não foi possível atualizar a lista. ${loadingError}`}
          variant="error"
        />
      )}
      {actionError && <Message text={actionError} variant="error" />}

      {isLoading ? (
        <Message text="Carregando livros..." />
      ) : loadingError && books.length === 0 ? (
        <Message
          text={`Não foi possível carregar os livros. ${loadingError}`}
          variant="error"
        />
      ) : (
        <FlatList
          data={filteredBooks}
          keyExtractor={(book) => book.id.toString()}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          ListEmptyComponent={<Message text="Nenhum livro encontrado" />}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              isUpdating={updatingIds.has(item.id)}
              isDeleting={deletingIds.has(item.id)}
              onToggleRead={handleToggleRead}
              onDelete={confirmDeleteBook}
              onEdit={onEditBook}
            />
          )}
        />
      )}
      <Pressable
        onPress={onAddBook}
        style={({ pressed }) => [
          styles.floatingButton,
          pressed && styles.floatingButtonPressed,
        ]}>
        <MaterialIcons name="my-library-add" size={24} color={COLORS.white} />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },

  header: {
    alignItems: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },

  floatingButton: {
    backgroundColor: COLORS.primary,
    width: 50,
    height: 50,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    right: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 999,
  },

  floatingButtonPressed: {
    opacity: 0.8,
  },
});
