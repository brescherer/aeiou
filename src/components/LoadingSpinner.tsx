const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-16" role="status">
    <div className="h-8 w-8 animate-spin rounded-full border-3 border-muted border-t-primary" />
    <span className="sr-only">Carregando...</span>
  </div>
);

export default LoadingSpinner;
