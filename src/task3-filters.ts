import type { Book, BookFilter } from "./task1-types";

export const filterByAuthor = (authorName: string): BookFilter => {
  const query = authorName.trim().toLowerCase();
  return book => book.authors.some(author => author.toLowerCase().includes(query));
};

export const filterByMinYear = (year: number): BookFilter => {
  return book => book.year !== undefined && book.year >= year;
};

export const filterByMinRating = (rating: number): BookFilter => {
  return book => book.rating !== undefined && book.rating >= rating;
};

export function applyFilters(books: Book[], filters: BookFilter[]): Book[] {
  return books.filter(book => filters.every(filter => filter(book)));
}
