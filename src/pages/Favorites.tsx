import { useState, useCallback } from 'react';
import { Heart } from 'lucide-react';
import BookGrid from '@/components/BookGrid';
import { getFavorites } from '@/lib/favorites';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState(() => getFavorites());

  const refresh = useCallback(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <main className="container py-8">
      <div className="mb-8 flex items-center gap-3">
        <Heart className="h-6 w-6 text-primary" />
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Meus Favoritos
        </h1>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
          <Heart className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <p className="font-heading text-lg text-muted-foreground">
            Nenhum favorito ainda
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Marque livros com o coração para salvá-los aqui
          </p>
        </div>
      ) : (
        <BookGrid books={favorites} onFavoriteChange={refresh} />
      )}
    </main>
  );
};

export default FavoritesPage;
