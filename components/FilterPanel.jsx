import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, X } from 'lucide-react';
import { useMovieContext } from '@/contexts/MovieContext';

export const FilterPanel = () => {
  const {
    categories,
    actors,
    selectedCategories,
    selectedActors,
    toggleCategory,
    toggleActor,
    clearFilters
  } = useMovieContext();

  const [showCategories, setShowCategories] = useState(false);
  const [showActors, setShowActors] = useState(false);

  const hasActiveFilters = selectedCategories.length > 0 || selectedActors.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        {/* Categories Filter */}
        <div>
          <button
            onClick={() => setShowCategories(!showCategories)}
            className="w-full flex items-center justify-between px-4 py-3 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <span className="font-semibold">Categories</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform ${showCategories ? 'rotate-180' : ''}`}
            />
          </button>
          {showCategories && (
            <div className="mt-2 p-3 bg-secondary/50 rounded-lg space-y-2">
              {categories.map(category => (
                <label key={category} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="w-4 h-4 rounded border-secondary text-accent accent-accent"
                  />
                  <span className="text-sm text-foreground">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Actors Filter */}
        <div>
          <button
            onClick={() => setShowActors(!showActors)}
            className="w-full flex items-center justify-between px-4 py-3 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <span className="font-semibold">Actors</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform ${showActors ? 'rotate-180' : ''}`}
            />
          </button>
          {showActors && (
            <div className="mt-2 p-3 bg-secondary/50 rounded-lg space-y-2 max-h-48 overflow-y-auto">
              {actors.map(actor => (
                <label key={actor} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedActors.includes(actor)}
                    onChange={() => toggleActor(actor)}
                    className="w-4 h-4 rounded border-secondary text-accent accent-accent"
                  />
                  <span className="text-sm text-foreground">{actor}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full border-accent text-accent hover:bg-accent hover:text-background"
        >
          <X className="h-4 w-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );
};
