import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { ReviewCard } from '@/components/ReviewCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, 
  Calendar, 
  Eye, 
  Clock, 
  User, 
  ArrowLeft,
  Play,
  Heart,
  Share,
  MessageSquare
} from 'lucide-react';
import { mockMovies, getReviewsForMovie } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import cinemaHero from '@/assets/cinema-hero.jpg';
import styles from './MovieDetail.module.css';

export const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { state, dispatch } = useApp();
  const { toast } = useToast();

  const [movie, setMovie] = useState(() =>
    mockMovies.find(m => m.id === id) || null
  );
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState(
    searchParams.get('tab') === 'review' ? 'review' : 'overview'
  );
  const [newReview, setNewReview] = useState({
    title: '',
    content: '',
    rating: 5,
  });

  useEffect(() => {
    if (movie) {
      setReviews(getReviewsForMovie(movie.id));
    } else {
      navigate('/');
    }
  }, [movie, navigate]);

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!newReview.title.trim() || !newReview.content.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in the review title and content",
        variant: "destructive",
      });
      return;
    }

    const review = {
      id: `review-${Date.now()}`,
      movieId: movie.id,
      reviewerName: state.currentUser?.username || 'Anonymous',
      reviewTitle: newReview.title,
      content: newReview.content,
      rating: newReview.rating,
      thumbsUp: 0,
      thumbsDown: 0,
      date: new Date().toISOString().split('T')[0],
    };

    dispatch({ type: 'ADD_REVIEW', payload: review });
    setReviews(prev => [review, ...prev]);
    toast({
      title: "Review Submitted!",
      description: "Thank you for sharing your thoughts",
    });

    setNewReview({ title: '', content: '', rating: 5 });
    setActiveTab('reviews');
  };

  const handleVote = (reviewId, type) => {
    dispatch({ type: 'UPDATE_REVIEW_VOTES', payload: { reviewId, type } });
    setReviews(prev =>
      prev.map(review =>
        review.id === reviewId
          ? { ...review, [type]: review[type] + 1 }
          : review
      )
    );
  };

  if (!movie) return null;

  return (
    <div className={styles.pageContainer}>
      <Navigation />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <img
          src={movie.banner || cinemaHero}
          alt={movie.title}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div>

        <Button
          variant="cinema"
          size="sm"
          onClick={() => navigate(-1)}
          className={styles.backButton}
        >
          <ArrowLeft size={16} />
          Back
        </Button>

        <div className={styles.heroContent}>
          <div className={styles.heroInner}>
            <img
              src={movie.poster}
              alt={movie.title}
              className={styles.poster}
            />

            <div className={styles.movieInfo}>
              <h1 className={styles.movieTitle}>{movie.title}</h1>

              <div className={styles.metaInfo}>
                <div><Calendar size={16} /> {new Date(movie.releaseDate).getFullYear()}</div>
                {movie.duration && <div><Clock size={16} /> {movie.duration}</div>}
                <div><Eye size={16} /> {movie.viewCount.toLocaleString()} views</div>
              </div>

              <div className={styles.ratingRow}>
                <Star className={styles.starIcon} />
                <span className={styles.ratingNumber}>{movie.rating.toFixed(1)}</span>
                <span className={styles.reviewCount}>({movie.reviewCount} reviews)</span>
                <Badge className={styles.genreBadge}>{movie.genre}</Badge>
              </div>

              <div className={styles.buttonGroup}>
                <Button variant="hero"><Play size={16} /> Watch Trailer</Button>
                <Button variant="outline"><Heart size={16} /> Add to Wishlist</Button>
                <Button variant="ghost"><Share size={16} /> Share</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className={styles.tabsSection}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={styles.tabList}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reviews">
              <MessageSquare size={16} /> Reviews ({reviews.length})
            </TabsTrigger>
            <TabsTrigger value="review">Write Review</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className={styles.overviewGrid}>
              <div>
                <h2 className={styles.sectionTitle}>Synopsis</h2>
                <p className={styles.synopsis}>{movie.description}</p>
                {movie.cast?.length > 0 && (
                  <div>
                    <h3 className={styles.subTitle}>Cast</h3>
                    <div className={styles.castList}>
                      {movie.cast.map((actor, i) => (
                        <Badge key={i}><User size={12} /> {actor}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.movieDetailsCard}>
                <h3 className={styles.subTitle}>Movie Details</h3>
                <div className={styles.detailList}>
                  {movie.director && <div><span>Director</span><span>{movie.director}</span></div>}
                  <div><span>Genre</span><span>{movie.genre}</span></div>
                  <div><span>Release Date</span><span>{new Date(movie.releaseDate).toLocaleDateString()}</span></div>
                  {movie.duration && <div><span>Runtime</span><span>{movie.duration}</span></div>}
                  <div><span>Rating</span><span>{movie.rating}/5</span></div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            {reviews.length === 0 ? (
              <div className={styles.noReviews}>
                <MessageSquare size={64} />
                <h3>No Reviews Yet</h3>
                <p>Be the first to share your thoughts about this movie</p>
                <Button variant="hero" onClick={() => setActiveTab('review')}>
                  Write First Review
                </Button>
              </div>
            ) : (
              <div className={styles.reviewList}>
                {reviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    onThumbsUp={(id) => handleVote(id, 'thumbsUp')}
                    onThumbsDown={(id) => handleVote(id, 'thumbsDown')}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Write Review Tab */}
          <TabsContent value="review">
            <div className={styles.reviewFormContainer}>
              <h2 className={styles.sectionTitle}>Share Your Review</h2>
              <form onSubmit={handleSubmitReview} className={styles.reviewForm}>
                <div>
                  <Label htmlFor="review-title">Review Title</Label>
                  <Input
                    id="review-title"
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    placeholder="Give your review a catchy title"
                  />
                </div>

                <div>
                  <Label htmlFor="rating">Rating</Label>
                  <div className={styles.ratingStars}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className={styles.starButton}
                      >
                        <Star
                          className={star <= newReview.rating ? styles.starFilled : styles.starEmpty}
                        />
                      </button>
                    ))}
                    <span>{newReview.rating}/5 stars</span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="review-content">Your Review</Label>
                  <Textarea
                    id="review-content"
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    placeholder="What did you think about this movie?"
                    rows={6}
                  />
                </div>

                <div className={styles.formButtons}>
                  <Button type="submit" variant="hero">Submit Review</Button>
                  <Button type="button" variant="outline" onClick={() => setActiveTab('overview')}>
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
};
