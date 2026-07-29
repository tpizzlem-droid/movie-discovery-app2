import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Bookmark, Star } from 'lucide-react';
import { useMovieContext } from '@/contexts/MovieContext';

export const MovieCard = ({ movie, onMovieClick }) => {
  const { likedMovies, watchLaterMovies, toggleLike, toggleWatchLater } = useMovieContext();
  
  const isLiked = likedMovies.has(movie.id);
  const isWatchLater = watchLaterMovies.has(movie.id);

  const handleLikeClick = (e) => {
    e.stopPropagation();
    toggleLike(movie.id);
  };

  const handleWatchLaterClick = (e) => {
    e.stopPropagation();
    toggleWatchLater(movie.id);
  };

  return (
    <Card
      onClick={() => onMovieClick(movie)}
      className="group cursor-pointer bg-secondary text-foreground hover:shadow-xl transition-all duration-300 overflow-hidden border-secondary hover:border-accent"
    >
      {/* Movie Poster Image */}
      <div className="relative w-full aspect-video overflow-hidden bg-secondary">
        {movie.posterImage ? (
          <>
            <img 
              src={movie.posterImage}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
            <div className="text-center px-4 py-8">
              <div className="text-4xl font-bold text-accent mb-2">
                {movie.title.split(' ')[0]}
              </div>
              <div className="text-sm text-foreground/60">{movie.kind}</div>
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3">
        {/* Title and Rating */}
        <div>
          <h3 className="font-bold text-lg text-foreground line-clamp-2">
            {movie.title}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-semibold text-accent">{movie.rating}</span>
            <span className="text-xs text-foreground/60 ml-2">{movie.category}</span>
          </div>
        </div>

        {/* Epilogue */}
        <p className="text-sm text-foreground/70 line-clamp-2">
          {movie.epilogue}
        </p>

        {/* Metadata */}
        <div className="text-xs text-foreground/50 space-y-1">
          <div>{movie.dateReleased}</div>
          <div className="line-clamp-1">
            {movie.actors.slice(0, 2).join(', ')}
            {movie.actors.length > 2 && '...'}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLikeClick}
            className={`flex-1 ${
              isLiked
                ? 'bg-accent text-background hover:bg-accent/90'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            <Heart className={`h-4 w-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
            Like
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleWatchLaterClick}
            className={`flex-1 ${
              isWatchLater
                ? 'bg-accent text-background hover:bg-accent/90'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            <Bookmark className={`h-4 w-4 mr-2 ${isWatchLater ? 'fill-current' : ''}`} />
            Watch
          </Button>
        </div>
      </div>
    </Card>
  );
};
