import { BookOpen, Heart, Download } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const AppHeader = () => {
  const location = useLocation();

  const navItems = [
    { to: '/biblioteca', icon: Download, label: 'Biblioteca' },
    { to: '/favoritos', icon: Heart, label: 'Favoritos' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Página inicial">
          <BookOpen className="h-6 w-6 text-primary" strokeWidth={2.5} />
          <span className="font-heading text-xl font-bold text-foreground">
            Biblio
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary ${
                location.pathname === to
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground'
              }`}
              aria-label={label}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default AppHeader;
