import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AppHeader from "./components/AppHeader";
import Index from "./pages/Index";
import SearchPage from "./pages/Search";
import FavoritesPage from "./pages/Favorites";
import LibraryPage from "./pages/Library";
import ReaderPage from "./pages/Reader";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isReader = location.pathname.startsWith('/ler/');
  return (
    <>
      {!isReader && <AppHeader />}
      {children}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/busca" element={<SearchPage />} />
            <Route path="/favoritos" element={<FavoritesPage />} />
            <Route path="/biblioteca" element={<LibraryPage />} />
            <Route path="/ler/:bookId" element={<ReaderPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
