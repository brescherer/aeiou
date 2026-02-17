import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import BookGrid from '@/components/BookGrid';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getTrendingBooks } from '@/lib/openLibrary';

const Index = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ['trending-books'],
    queryFn: getTrendingBooks,
    staleTime: 1000 * 60 * 30,
  });

  console.log(data)
  const handleSearch = (query: string) => {
    navigate(`/busca?q=${encodeURIComponent(query)}`);
  };

  return (
    <main className="container py-8 md:py-12">
      {/* Hero */}
      <section className="mx-auto mb-12 max-w-2xl text-center animate-fade-in">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <BookOpen className="h-8 w-8 text-primary" strokeWidth={2} />
          </div>
        </div>
        <h1 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
          Descubra livros gratuitos
        </h1>
        <p className="mt-3 text-base text-muted-foreground md:text-lg">
          Explore milhares de livros de domínio público disponíveis para leitura imediata.
        </p>
        <div className="mt-8">
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Trending */}
      <section aria-label="Livros populares" className="animate-slide-up">
        <h2 className="mb-6 font-heading text-xl font-bold text-foreground">
          Populares
        </h2>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <BookGrid books={data?.docs || []} />
        )}
      </section>
    </main>
  );
};

export default Index;
