import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import AddBookScreen from './screens/AddBookScreen';
import EditBookScreen from './screens/EditBookScreen';

import { Book } from './types/Book';

type Screen = 'home' | 'addBook' | 'editBook';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  function goHome() {
    setSelectedBook(null);
    setScreen('home');
  }

  function openEditScreen(book: Book) {
    setSelectedBook(book);
    setScreen('editBook');
  }

  function openAddScreen() {
    setScreen('addBook');
  }

  return (
    <SafeAreaProvider>
      {screen === 'addBook' ? (
        <AddBookScreen onBack={goHome} />
      ) : screen === 'editBook' && selectedBook ? (
        <EditBookScreen book={selectedBook} onBack={goHome} />
      ) : (
        <HomeScreen onAddBook={openAddScreen} onEditBook={openEditScreen} />
      )}
    </SafeAreaProvider>
  );
}
