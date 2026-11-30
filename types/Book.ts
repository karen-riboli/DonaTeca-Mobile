export type Book = {
  id: number;
  title: string;
  author: string;
  isRead: boolean;
};

export type BookUpdates = {
  title?: string;
  author?: string;
  isRead?: boolean;
};