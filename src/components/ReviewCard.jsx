import { ThumbsUp, ThumbsDown, Star, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ReviewCard = ({ review, onThumbsUp, onThumbsDown, className }) => {
  return (
    <div className={`bg-gradient-card rounded-lg p-6 border border-border/40 hover:border-primary/20 transition-all duration-300 ${className}`}>
      {/* Review Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="font-semibold text-foreground text-lg mb-1">
            {review.reviewTitle}
          </h4>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-medium text-primary">@{review.reviewerName}</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date(review.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        
        {/* Star Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-4 h-4 ${
                star <= review.rating
                  ? 'fill-gold text-gold'
                  : 'text-muted-foreground/40'
              }`}
            />
          ))}
          <span className="ml-1 text-sm font-medium text-foreground">
            {review.rating}/5
          </span>
        </div>
      </div>
      
      {/* Review Content */}
      <p className="text-muted-foreground leading-relaxed mb-4">
        {review.content}
      </p>
      
      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onThumbsUp && onThumbsUp(review.id)}
          className="flex items-center gap-2 text-success hover:text-success hover:bg-success/10"
        >
          <ThumbsUp className="w-4 h-4" />
          <span className="text-sm">{review.thumbsUp}</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onThumbsDown && onThumbsDown(review.id)}
          className="flex items-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <ThumbsDown className="w-4 h-4" />
          <span className="text-sm">{review.thumbsDown}</span>
        </Button>
      </div>
    </div>
  );
};
