
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { MovieCard } from '@/components/MovieCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Film, Filter } from 'lucide-react';
import { getMoviesByGenre, genres } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import styles from './Home.module.css';

export const Home = () => {
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(null);

  // get movies grouped by genre (returns object: { GenreName: [movies...] })
  const moviesByGenre = useMemo(() => getMoviesByGenre(), []);

  // Filter movies based on search and genre
  const filteredMoviesByGenre = useMemo(() => {
    const filtered = {};

    Object.entries(moviesByGenre).forEach(([genre, movies]) => {
      if (selectedGenre && selectedGenre !== genre) return;

      const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (filteredMovies.length > 0) filtered[genre] = filteredMovies;
    });

    return filtered;
  }, [moviesByGenre, searchQuery, selectedGenre]);

  const handleMovieSelect = (movie) => {
    dispatch({ type: 'SELECT_MOVIE', payload: movie });
    navigate(`/movie/${movie.id}`);
  };

  const handleReviewMovie = (movie) => {
    dispatch({ type: 'SELECT_MOVIE', payload: movie });
    navigate(`/movie/${movie.id}?tab=review`);
  };

  const scrollToGenre = (genre) => {
    setSelectedGenre(null);
    const el = document.getElementById(`genre-${genre}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearFilters = () => {
    setSelectedGenre(null);
    setSearchQuery('');
  };

  return (
    <div className={`${styles.page} min-h-screen`}>
      {/* Navigation with a callback for search (if your Navigation supports it) */}
      <Navigation onSearch={setSearchQuery} />

      {/* Hero Section */}
      <section className={`${styles.hero} relative py-20 overflow-hidden`}>
        {/* decorative gradients */}
        <div className={styles.heroGradientLeft} />
        <div className={styles.heroGradientRight} />

        <div className="container mx-auto px-4 text-center relative">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 ${styles.iconWrapper}`}>
            <Film className="w-10 h-10" />
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">Discover Amazing Movies</h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Explore thousands of movies, read authentic reviews, and share your own thoughts with the TrustView community
          </p>

          {/* Genre Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Button
              variant={selectedGenre === null ? 'hero' : 'ghost'}
              size="sm"
              onClick={clearFilters}
              className={selectedGenre === null ? styles.heroFilterButton : styles.filterButton}
            >
              <Filter className="w-4 h-4 mr-2" />
              All Genres
            </Button>

            {genres.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? 'cinema' : 'ghost'}
                size="sm"
                onClick={() => setSelectedGenre(genre)}
                className={selectedGenre === genre ? styles.genreButtonActive : styles.genreButton}
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Movies by Genre */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {searchQuery && (
            <div className="mb-8">
              <Badge variant="outline" className="text-sm">
                Search results for "{searchQuery}"
              </Badge>
            </div>
          )}

          {Object.entries(filteredMoviesByGenre).length === 0 ? (
            <div className="text-center py-20">
              <Film className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No movies found</h3>
              <p className="text-gray-300 mb-4">Try adjusting your search or genre filter</p>
              <Button variant="outline" onClick={clearFilters} className={styles.clearButton}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-16">
              {Object.entries(filteredMoviesByGenre).map(([genre, movies], genreIndex) => (
                <div
                  key={genre}
                  id={`genre-${genre}`}
                  className={`${styles.genreSection}`}
                  style={{ animationDelay: `${genreIndex * 120}ms` }}
                >
                  {/* Genre Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <h2 className="text-3xl font-bold text-white">{genre}</h2>
                      <Badge className={styles.countBadge}>
                        {movies.length} movie{movies.length !== 1 ? 's' : ''}
                      </Badge>
                    </div>

                    {!selectedGenre && (
                      <Button variant="ghost" size="sm" onClick={() => scrollToGenre(genre)}>
                        View All
                      </Button>
                    )}
                  </div>

                  {/* Movies Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {movies.map((movie, movieIndex) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onViewDetails={handleMovieSelect}
                        onReview={handleReviewMovie}
                        className={`${styles.movieCard}`}
                        style={{ animationDelay: `${movieIndex * 80}ms` }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* small footer spacing */}
      <div className="py-12" />
    </div>
  );
};
