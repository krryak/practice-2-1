export interface Book {
  readonly id: string;
  title: string;
  authors: string[];
  year?: number;
  rating?: number;
}

export type Catalog = Record<string, Book>;
export type BookFilter = (book: Book) => boolean;

export function formatBook(book: Book): string {
  const year = book.year === undefined ? "" : ` (${book.year})`;
  return `${book.title}${year} — ${book.authors.join(", ")}`;
}

export function calculateAverageYear(books: Book[]): number {
  let sum = 0;
  let count = 0;
  for (const book of books) {
    if (book.year !== undefined) {
      sum += book.year;
      count++;
    }
  }
  return count === 0 ? 0 : sum / count;
}
