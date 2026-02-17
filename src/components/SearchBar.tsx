import { Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
  placeholder?: string;
}

const SearchBar = ({ onSearch, initialQuery = '', placeholder = 'Buscar livros, autores...' }: SearchBarProps) => {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xl mx-auto" role="search">
      <label htmlFor="search-input" className="sr-only">
        Buscar livros
      </label>
      <Search
        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground pointer-events-none"
        aria-hidden="true"
      />
      <input
        id="search-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border bg-card py-3.5 pl-12 pr-4 text-base font-body text-foreground placeholder:text-muted-foreground shadow-soft transition-shadow focus:shadow-card focus:outline-none focus:ring-2 focus:ring-primary/30"
        autoComplete="off"
      />
    </form>
  );
};

export default SearchBar;
