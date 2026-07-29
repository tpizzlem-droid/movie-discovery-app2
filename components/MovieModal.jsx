import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Heart, Bookmark, Star, X } from 'lucide-react';
import { useMovieContext } from '@/contexts/MovieContext';

export const MovieModal = ({ movie, isOpen, onClose }) => {
  const { likedMovies, watchLaterMovies, toggleLike, toggleWatchLater } = useMovieContext();
  
  if (!movie) return null;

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-background border-secondary max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl font-bold text-foreground">
            {movie.title}
          </DialogTitle>
          <DialogClose asChild>
            <button className="absolute right-4 top-4">
              <X className="h-5 w-5 text-foreground/60 hover:text-foreground" />
            </button>
          </DialogClose>
        </DialogHeader>

        <div className="space-y-6">
          {/* Trailer */}
          <div className="w-full">
            <iframe
              width="100%"
              height="400"
              src={movie.trailer}
              title={movie.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          </div>

          {/* Movie Details */}
          <div className="space-y-4">
            {/* Title and Rating */}
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="text-lg font-bold text-accent">{movie.rating}</span>
                </div>
                <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm font-semibold">
                  {movie.category}
                </span>
                <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-sm">
                  {movie.kind}
                </span>
              </div>
            </div>

            {/* Epilogue */}
            <div>
              <h3 className="text-sm font-semibold text-foreground/70 mb-2">Synopsis</h3>
              <p className="text-foreground/80 leading-relaxed">
                {movie.epilogue}
              </p>
            </div>

            {/* Movie Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                  Release Date
                </h4>
                <p className="text-foreground">{movie.dateReleased}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                  Type
                </h4>
                <p className="text-foreground">{movie.type}</p>
              </div>
              <div className="col-span-2">
                <h4 className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                  Cast
                </h4>
                <p className="text-foreground">{movie.actors.join(', ')}</p>
              </div>
              <div className="col-span-2">
                <h4 className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                  Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                  {movie.keywords.map(keyword => (
                    <span
                      key={keyword}
                      className="px-2 py-1 bg-secondary text-foreground/80 rounded text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleLikeClick}
                className={`flex-1 ${
                  isLiked
                    ? 'bg-accent text-background hover:bg-accent/90'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                <Heart className={`h-5 w-5 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                {isLiked ? 'Liked' : 'Like'}
              </Button>
              <Button
                onClick={handleWatchLaterClick}
                className={`flex-1 ${
                  isWatchLater
                    ? 'bg-accent text-background hover:bg-accent/90'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                <Bookmark className={`h-5 w-5 mr-2 ${isWatchLater ? 'fill-current' : ''}`} />
                {isWatchLater ? 'Saved' : 'Watch Later'}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
