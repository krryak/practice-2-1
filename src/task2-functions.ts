import type { Book, Catalog } from "./task1-types";

export function addBook(catalog: Catalog, book: Book): Catalog {
  return { ...catalog, [book.id]: book };
}

export function removeBook(catalog: Catalog, id: string): Catalog {
  const { [id]: removed, ...remaining } = catalog;
  return remaining;
}

export function getBook(catalog: Catalog, id: string): Book | undefined {
  return Object.prototype.hasOwnProperty.call(catalog, id) ? catalog[id] : undefined;
}
