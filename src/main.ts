import "./styles.css";
import { type Book, type BookFilter, type Catalog, formatBook } from "./task1-types";
import { addBook, removeBook } from "./task2-functions";
import { createBookFromForm } from "./task4-integration";
import { applyFilters, filterByAuthor, filterByMinYear } from "./task3-filters";

const form = document.querySelector("#bookForm") as HTMLFormElement;
const filterForm = document.querySelector("#filters") as HTMLFormElement;
const authorInput = document.querySelector("#filterAuthor") as HTMLInputElement;
const yearInput = document.querySelector("#filterYear") as HTMLInputElement;
const bookList = document.querySelector("#bookList") as HTMLDivElement;
const counter = document.querySelector("#counter") as HTMLSpanElement;
const errorMessage = document.querySelector("#errorMessage") as HTMLDivElement;

let catalog: Catalog = {
  "1": { id: "1", title: "TypeScript Guide", authors: ["John Doe"], year: 2024 },
  "2": { id: "2", title: "JavaScript Basics", authors: ["Jane Smith"], year: 2022 }
};

function renderBooks(books: Book[]) {
  bookList.replaceChildren();
  const total = Object.keys(catalog).length;
  counter.textContent = "Показано " + books.length + " из " + total;
  if (!books.length) {
    bookList.textContent = total ? "Книги не найдены. Измените фильтры." : "Каталог пока пуст.";
  }

  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";
    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = book.title;
    title.title = formatBook(book);
    const authors = document.createElement("p");
    authors.textContent = book.authors.join(", ");
    info.append(title, authors);
    if (book.year !== undefined) {
      const year = document.createElement("p");
      year.className = "year";
      year.textContent = "Год: " + book.year;
      info.append(year);
    }
    if (book.rating !== undefined) {
      const rating = document.createElement("p");
      rating.className = "rating";
      rating.textContent = "★ " + book.rating;
      info.append(rating);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "link delete";
    deleteBtn.textContent = "Удалить";
    deleteBtn.addEventListener("click", () => {
      catalog = removeBook(catalog, book.id);
      refreshList();
    });
    card.append(info, deleteBtn);
    bookList.append(card);
  });
}

function refreshList() {
  const filters: BookFilter[] = [];
  if (authorInput.value.trim()) filters.push(filterByAuthor(authorInput.value));
  if (yearInput.value) filters.push(filterByMinYear(Number(yearInput.value)));
  renderBooks(applyFilters(Object.values(catalog), filters));
}

form.addEventListener("submit", event => {
  event.preventDefault();
  errorMessage.textContent = "";
  try {
    const book = createBookFromForm(new FormData(form));
    catalog = addBook(catalog, book);
    form.reset();
    refreshList();
  } catch (error) {
    if (error instanceof Error) errorMessage.textContent = error.message;
  }
});

filterForm.addEventListener("submit", event => {
  event.preventDefault();
  refreshList();
});
filterForm.addEventListener("reset", () => queueMicrotask(refreshList));
refreshList();
