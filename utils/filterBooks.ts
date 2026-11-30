import { Book } from '../types/Book';

export function filterBooks(books: Book[], searchTerm: string): Book[] {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return books.filter((book) => {
    const title = book.title.toLowerCase();
    const author = book.author.toLowerCase();

    return (
      title.includes(normalizedSearch) || author.includes(normalizedSearch)
    );
  });
}
