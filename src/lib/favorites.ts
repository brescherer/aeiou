import type { Book } from './openLibrary';

const FAVORITES_KEY = 'biblio-favorites';

export function getFavorites(): Book[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addFavorite(book: Book): void {
  const favorites = getFavorites();
  if (!favorites.some((b) => b.key === book.key)) {
    favorites.push(book);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(bookKey: string): void {
  const favorites = getFavorites().filter((b) => b.key !== bookKey);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(bookKey: string): boolean {
  return getFavorites().some((b) => b.key === bookKey);
}
