import { Heart, Download, BookOpen, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { type Book, getCoverUrl } from '@/lib/openLibrary';
import { isFavorite, addFavorite, removeFavorite } from '@/lib/favorites';
import { fetchBookText, saveBook, isBookDownloaded } from '@/lib/bookStorage';
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

interface BookCardProps {
  book: Book;
  onFavoriteChange?: () => void;
}

const BookCard = ({ book, onFavoriteChange }: BookCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fav, setFav] = useState(() => isFavorite(book.key));
  const [imgError, setImgError] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const iaId = book.ia?.[0];

  useEffect(() => {
    if (iaId) {
      isBookDownloaded(iaId).then(setDownloaded);
    }
  }, [iaId]);

  const toggleFavorite = () => {
    if (fav) {
      removeFavorite(book.key);
    } else {
      addFavorite(book);
    }
    setFav(!fav);
    onFavoriteChange?.();
  };

  const handleDownload = async () => {
    if (!iaId) return;
    console.log(iaId)
    setDownloading(true);
    try {
      const content = await fetchBookText(iaId);
      await saveBook({
        id: iaId,
        title: book.title,
        author: book.author_name?.join(', ') || '',
        content,
        coverUrl: book.cover_i ? getCoverUrl(book.cover_i, 'S') : undefined,
        downloadedAt: Date.now(),
        sizeBytes: new Blob([content]).size,
      });
      setDownloaded(true);
      toast({ title: 'Livro baixado!', description: 'Disponível na sua biblioteca offline.' });
    } catch (err: any) {
      toast({
        title: 'Erro ao baixar',
        description: err?.message || 'Não foi possível baixar o livro.',
        variant: 'destructive',
      });
    } finally {
      setDownloading(false);
    }
  };

  const handleRead = () => {
    if (iaId) {
      navigate(`/ler/${encodeURIComponent(iaId)}`);
    }
  };

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-0.5 animate-fade-in"
      aria-label={`Livro: ${book.title}`}
    >
      {/* Cover */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-secondary">
        {book.cover_i && !imgError ? (
          <img
            src={getCoverUrl(book.cover_i, 'M')}
            alt={`Capa de ${book.title}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <span className="text-center font-heading text-sm font-bold text-muted-foreground leading-tight">
              {book.title}
            </span>
          </div>
        )}
        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-soft transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
          aria-label={fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              fav ? 'fill-primary text-primary' : 'text-muted-foreground'
            }`}
          />
        </button>

        {/* Downloaded badge */}
        {downloaded && (
          <div className="absolute left-2 top-2 flex h-7 items-center gap-1 rounded-full bg-primary/90 px-2 text-[10px] font-semibold text-primary-foreground">
            <Download className="h-3 w-3" />
            Offline
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <h3 className="font-heading text-sm font-bold text-foreground leading-snug line-clamp-2">
          {book.title}
        </h3>
        {book.author_name && (
          <p className="text-xs text-muted-foreground line-clamp-1">
            {book.author_name.join(', ')}
          </p>
        )}
        {book.first_publish_year && (
          <p className="text-xs text-muted-foreground">
            {book.first_publish_year}
          </p>
        )}

        {/* Action buttons */}
        {iaId && (
          <div className="mt-auto flex flex-col gap-1.5 pt-2">
            {downloaded ? (
              <button
                onClick={handleRead}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 justify-center"
                aria-label={`Ler ${book.title}`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Ler agora
              </button>
            ) : (
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 justify-center disabled:opacity-60"
                aria-label={`Baixar ${book.title}`}
              >
                {downloading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {downloading ? 'Baixando...' : 'Baixar'}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default BookCard;
