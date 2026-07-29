import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X, Search } from 'lucide-react';
import { useMovieContext } from '@/contexts/MovieContext';

export const SearchBar = () => {
  const { searchTerm, updateSearch } = useMovieContext();

  const handleClear = () => {
    updateSearch('');
  };

  return (
    <div className="w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent h-5 w-5" />
        <Input
          type="text"
          placeholder="Search movies by title..."
          value={searchTerm}
          onChange={(e) => updateSearch(e.target.value)}
          className="pl-10 pr-10 bg-secondary text-foreground border-secondary focus:border-accent"
        />
        {searchTerm && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
