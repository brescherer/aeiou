import type { Book } from '@/lib/openLibrary';
import BookCard from './BookCard';

interface BookGridProps {
  books: Book[];
  onFavoriteChange?: () => void;
}

const BookGrid = ({ books, onFavoriteChange }: BookGridProps) => {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="font-heading text-lg text-muted-foreground">
          Nenhum livro encontrado
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tente buscar por outro termo
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {books.map((book) => (
        <BookCard key={book.key} book={book} onFavoriteChange={onFavoriteChange} />
      ))}
    </div>
  );
};

export default BookGrid;
