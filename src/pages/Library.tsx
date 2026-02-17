import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, BookOpen, Trash2 } from 'lucide-react';
import { getAllBooks, deleteBook, type StoredBook } from '@/lib/bookStorage';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import LoadingSpinner from '@/components/LoadingSpinner';

const LibraryPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: books, isLoading } = useQuery({
    queryKey: ['downloaded-books'],
    queryFn: getAllBooks,
  });

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    await deleteBook(id);
    queryClient.invalidateQueries({ queryKey: ['downloaded-books'] });
    setDeletingId(null);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <main className="container py-8">
      <div className="mb-8 flex items-center gap-3">
        <Download className="h-6 w-6 text-primary" />
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Minha Biblioteca
        </h1>
      </div>

      {(!books || books.length === 0) ? (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
          <Download className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <p className="font-heading text-lg text-muted-foreground">
            Nenhum livro baixado
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Busque livros e baixe-os para ler offline
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {books.map((book) => (
            <article
              key={book.id}
              className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-soft transition-all hover:shadow-card animate-fade-in"
            >
              {/* Cover thumbnail */}
              {book.coverUrl ? (
                <img
                  src={book.coverUrl}
                  alt=""
                  className="h-16 w-11 rounded-md object-cover flex-shrink-0"
                />
              ) : (
                <div className="flex h-16 w-11 items-center justify-center rounded-md bg-secondary flex-shrink-0">
                  <BookOpen className="h-5 w-5 text-muted-foreground" />
                </div>
              )}

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-sm font-bold text-foreground line-clamp-1">
                  {book.title}
                </h3>
                {book.author && (
                  <p className="text-xs text-muted-foreground line-clamp-1">{book.author}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatSize(book.sizeBytes)} · Baixado em {formatDate(book.downloadedAt)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => navigate(`/ler/${encodeURIComponent(book.id)}`)}
                  className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  aria-label={`Ler ${book.title}`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Ler
                </button>
                <button
                  onClick={() => handleDelete(book.id)}
                  disabled={deletingId === book.id}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                  aria-label={`Remover ${book.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default LibraryPage;
