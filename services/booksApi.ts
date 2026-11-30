import { Book, BookUpdates } from '../types/Book';

import { capitalizeWords } from '../utils/string';

const API_URL = 'https://donateca.onrender.com/api/books';

type ApiBook = {
  id: number;
  title: string;
  author: string;
  is_read: boolean;
};

type ApiBooksResponse = {
  books: ApiBook[];
};

type CreateBookInput = {
  title: string;
  author: string;
  isRead: boolean;
};

function mapApiBook(apiBook: ApiBook): Book {
  return {
    id: apiBook.id,
    title: apiBook.title,
    author: apiBook.author,
    isRead: apiBook.is_read,
  };
}

export async function getBooks(): Promise<Book[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Falha ao buscar livros');
  }

  const data: ApiBooksResponse = await response.json();

  return data.books.map(mapApiBook);
}

export async function createBook(book: CreateBookInput): Promise<Book> {
  const payload = {
    ...book,
    title: capitalizeWords(book.title),
    author: capitalizeWords(book.author),
  };

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Falha ao criar livro');
  }

  const data: ApiBooksResponse = await response.json();
  return mapApiBook(data.books[0]);
}

export async function updateBook(
  id: number,
  updates: BookUpdates
): Promise<Book> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error('Falha ao atualizar livro');
  }

  const data: ApiBooksResponse = await response.json();

  return mapApiBook(data.books[0]);
}

export async function deleteBook(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

  if (!response.ok) {
    throw new Error('Falha ao excluir livro');
  }
}
