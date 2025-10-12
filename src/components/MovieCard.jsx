import { Star, Calendar, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

// ✅ Removed Movie import, JS does not need type imports

export const MovieCard = ({ movie, onViewDetails, onReview, className, style }) => {
  return (
    <div 
      className={`group relative bg-gradient-card rounded-xl overflow-hidden movie-card-shadow hover:shadow-elevated transition-all duration-300 animate-movie-hover ${className}`}
      style={style}
    >
      {/* Movie Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={movie.poster} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          <div className="w-full space-y-2">
            <Button 
              variant="hero" 
              size="sm" 
              onClick={() => onViewDetails(movie)}
              className="w-full text-xs font-semibold"
            >
              View Details
            </Button>
            {onReview && (
              <Button 
                variant="cinema" 
                size="sm" 
                onClick={() => onReview(movie)}
                className="w-full text-xs"
              >
                Review This Movie
              </Button>
            )}
          </div>
        </div>
      </div>
      
      {/* Movie Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground text-lg line-clamp-1 mb-1">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="w-3 h-3" />
            <span>{new Date(movie.releaseDate).getFullYear()}</span>
          </div>
        </div>
        
        {/* Rating & Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-foreground font-medium text-sm">
              {movie.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground text-xs">
              ({movie.reviewCount})
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Eye className="w-3 h-3" />
            <span>{movie.viewCount.toLocaleString()}</span>
          </div>
        </div>
        
        {/* Genre Badge */}
        <div className="flex">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
            {movie.genre}
          </span>
        </div>
      </div>
    </div>
  );
};
