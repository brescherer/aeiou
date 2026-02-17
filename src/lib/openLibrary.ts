export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
  subject?: string[];
  language?: string[];
  edition_count?: number;
  ia?: string[];
}

export interface SearchResult {
  numFound: number;
  docs: Book[];
}

export interface BookDetails {
  title: string;
  description?: string | { value: string };
  covers?: number[];
  subjects?: string[];
  authors?: { author: { key: string } }[];
  first_publish_date?: string;
}

export interface AuthorDetails {
  name: string;
  bio?: string | { value: string };
  birth_date?: string;
  death_date?: string;
}

const BASE_URL = 'https://openlibrary.org';

export function getCoverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export function getReadUrl(iaId: string): string {
  return `https://archive.org/details/${iaId}`;
}

export async function searchBooks(query: string, page = 1, limit = 20): Promise<SearchResult> {
  const offset = (page - 1) * limit;
  const res = await fetch(
    `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&offset=${offset}&limit=${limit}&has_fulltext=true`
  );
  if (!res.ok) throw new Error('Falha ao buscar livros');
  return res.json();
}

export async function getBookDetails(workKey: string): Promise<BookDetails> {
  const res = await fetch(`${BASE_URL}${workKey}.json`);
  if (!res.ok) throw new Error('Falha ao buscar detalhes do livro');
  return res.json();
}

export async function getAuthorDetails(authorKey: string): Promise<AuthorDetails> {
  const res = await fetch(`${BASE_URL}${authorKey}.json`);
  if (!res.ok) throw new Error('Falha ao buscar autor');
  return res.json();
}

export async function getTrendingBooks(): Promise<SearchResult> {
  const res = await fetch(
    `${BASE_URL}/search.json?q=subject:fiction&sort=rating&limit=12&has_fulltext=true`
  );
  if (!res.ok) throw new Error('Falha ao buscar livros populares');
  console.log(res)
  return res.json();
}

export function getDescription(desc?: string | { value: string }): string {
  if (!desc) return '';
  if (typeof desc === 'string') return desc;
  return desc.value || '';
}
