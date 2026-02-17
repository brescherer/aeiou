import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Type, BookOpen } from 'lucide-react';
import { getBook, getProgress, saveProgress, type StoredBook } from '@/lib/bookStorage';
import LoadingSpinner from '@/components/LoadingSpinner';

const FONT_SIZES = [14, 16, 18, 20, 22, 24];

const ReaderPage = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);
  const [book, setBook] = useState<StoredBook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fontSizeIndex, setFontSizeIndex] = useState(2); // 18px default
  const [showControls, setShowControls] = useState(true);
  const [percentage, setPercentage] = useState(0);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  // Load book
  useEffect(() => {
    if (!bookId) return;
    const load = async () => {
      try {
        const stored = await getBook(decodeURIComponent(bookId));
        if (!stored) {
          setError('Livro não encontrado. Baixe-o primeiro.');
          return;
        }
        setBook(stored);

        // Restore progress
        const progress = await getProgress(stored.id);
        if (progress && contentRef.current) {
          requestAnimationFrame(() => {
            window.scrollTo(0, progress.scrollPosition);
          });
        }
      } catch {
        setError('Erro ao carregar o livro.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [bookId]);

  // Restore scroll after content renders
  useEffect(() => {
    if (!book) return;
    const restore = async () => {
      const progress = await getProgress(book.id);
      if (progress) {
        requestAnimationFrame(() => {
          window.scrollTo(0, progress.scrollPosition);
        });
      }
    };
    restore();
  }, [book]);

  // Track scroll progress
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
    setPercentage(pct);

    // Debounced save
    if (book) {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = setTimeout(() => {
        saveProgress({
          bookId: book.id,
          scrollPosition: scrollTop,
          percentage: pct,
          lastReadAt: Date.now(),
        });
      }, 500);
    }
  }, [book]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const fontSize = FONT_SIZES[fontSizeIndex];

  if (loading) return <LoadingSpinner />;

  if (error || !book) {
    return (
      <main className="container py-16 text-center">
        <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
        <p className="font-heading text-lg text-muted-foreground">{error || 'Livro não encontrado'}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-sm text-primary underline"
        >
          Voltar
        </button>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 z-50 h-1 w-full bg-muted">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Controls */}
      {showControls && (
        <div className="fixed top-1 left-0 right-0 z-40 animate-fade-in">
          <div className="container flex items-center justify-between py-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 rounded-lg bg-background/90 backdrop-blur-md px-3 py-2 text-sm font-medium text-foreground shadow-soft transition-colors hover:bg-secondary"
              aria-label="Voltar"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Voltar</span>
            </button>

            <div className="flex items-center gap-1 rounded-lg bg-background/90 backdrop-blur-md px-2 py-1.5 shadow-soft">
              <button
                onClick={() => setFontSizeIndex((i) => Math.max(0, i - 1))}
                disabled={fontSizeIndex <= 0}
                className="flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
                aria-label="Diminuir fonte"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <Type className="h-4 w-4 text-muted-foreground" />
              <button
                onClick={() => setFontSizeIndex((i) => Math.min(FONT_SIZES.length - 1, i + 1))}
                disabled={fontSizeIndex >= FONT_SIZES.length - 1}
                className="flex h-8 w-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
                aria-label="Aumentar fonte"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <span className="rounded-lg bg-background/90 backdrop-blur-md px-3 py-2 text-xs font-medium text-muted-foreground shadow-soft">
              {percentage}%
            </span>
          </div>
        </div>
      )}

      {/* Toggle controls on tap */}
      <button
        className="fixed inset-0 z-30 cursor-default"
        onClick={() => setShowControls((v) => !v)}
        aria-label="Mostrar/esconder controles"
        tabIndex={-1}
      />

      {/* Book content */}
      <article
        ref={contentRef}
        className="relative z-30 mx-auto max-w-2xl px-5 pb-24 pt-16 pointer-events-auto"
        style={{ fontSize: `${fontSize}px` }}
      >
        <header className="mb-10 border-b pb-6">
          <h1 className="font-heading text-2xl font-bold text-foreground leading-tight">
            {book.title}
          </h1>
          {book.author && (
            <p className="mt-2 text-base text-muted-foreground">{book.author}</p>
          )}
        </header>

        <div
          className="whitespace-pre-wrap leading-relaxed text-foreground font-body selection:bg-primary/20"
          style={{ lineHeight: 1.8 }}
        >
          {book.content}
        </div>
      </article>
    </div>
  );
};

export default ReaderPage;
