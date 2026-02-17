import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import SearchBar from '@/components/SearchBar';
import BookGrid from '@/components/BookGrid';
import LoadingSpinner from '@/components/LoadingSpinner';
import { searchBooks } from '@/lib/openLibrary';
import { Button } from '@/components/ui/button';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [query]);

  const { data, isLoading } = useQuery({
    queryKey: ['search', query, page],
    queryFn: () => searchBooks(query, page),
    enabled: !!query,
    staleTime: 1000 * 60 * 10,
  });

  const handleSearch = (newQuery: string) => {
    setSearchParams({ q: newQuery });
  };

  const totalPages = data ? Math.ceil(data.numFound / 20) : 0;

  return (
    <main className="container py-8">
      <div className="mb-8">
        <SearchBar onSearch={handleSearch} initialQuery={query} />
      </div>

      {query && (
        <p className="mb-6 text-sm text-muted-foreground">
          {data
            ? `${data.numFound.toLocaleString('pt-BR')} resultados para "${query}"`
            : 'Buscando...'}
        </p>
      )}

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <BookGrid books={data?.docs || []} />
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Anterior
              </Button>
              <span className="text-sm text-muted-foreground">
                {page} de {Math.min(totalPages, 50)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.min(totalPages, 50)}
              >
                Próxima
              </Button>
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default SearchPage;
