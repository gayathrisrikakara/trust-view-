// TrustView Mock Data - Movies, Reviews, and User Data
import posterImage from '../assets/image.png';
import bannerImage from '../assets/image.png'; // if you want same image for banner

// Optional: JSDoc typedefs for VSCode autocomplete
/**
 * @typedef {Object} Movie
 * @property {string} id
 * @property {string} title
 * @property {string} poster
 * @property {string} [banner]
 * @property {string} description
 * @property {string} releaseDate
 * @property {string} genre
 * @property {number} rating
 * @property {number} reviewCount
 * @property {number} viewCount
 * @property {string} [duration]
 * @property {string} [director]
 * @property {string[]} [cast]
 */

/**
 * @typedef {Object} Review
 * @property {string} id
 * @property {string} movieId
 * @property {string} reviewerName
 * @property {string} reviewTitle
 * @property {string} content
 * @property {number} rating
 * @property {number} thumbsUp
 * @property {number} thumbsDown
 * @property {string} date
 */

/**
 * @typedef {Object} Language
 * @property {string} code
 * @property {string} name
 * @property {string} flag
 */

// Languages
export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ts', name: 'Telugu', flag: 'ts' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
];

// Genres
export const genres = [
  'Action', 'Comedy', 'Drama', 'Romance', 'Thriller', 'Sci-Fi', 'Animation', 'Horror'
];

// Movies
export const mockMovies = [
  {
    id: '1',
    title: 'Neon Warriors',
    poster: posterImage,
  banner: bannerImage,
    description: 'In a dystopian future, elite cyber warriors battle for control of the digital realm.',
    releaseDate: '2024-03-15',
    genre: 'Action',
    rating: 4.5,
    reviewCount: 156,
    viewCount: 12500,
    duration: '2h 15m',
    director: 'Alex Rodriguez',
    cast: ['Marcus Chen', 'Elena Vasquez', 'Jake Morrison']
  },
  {
    id: '2',
    title: 'Thunder Strike',
    poster: 'https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=400&h=600&fit=crop',
    description: 'An elite special forces team must stop a terrorist organization from launching a devastating attack.',
    releaseDate: '2024-02-20',
    genre: 'Action',
    rating: 4.2,
    reviewCount: 89,
    viewCount: 8900,
    duration: '1h 58m',
  },
  {
    id: '3',
    title: 'Velocity',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop',
    description: 'High-speed chases and explosive action in this adrenaline-pumping thriller.',
    releaseDate: '2024-01-10',
    genre: 'Action',
    rating: 3.9,
    reviewCount: 67,
    viewCount: 7200,
  },
   // Comedy Movies
  {
    id: '4',
    title: 'The Laugh Track',
     poster: posterImage,
  banner: bannerImage,
    description: 'A struggling comedian discovers their laugh is literally contagious in this hilarious comedy.',
    releaseDate: '2024-04-01',
    genre: 'Comedy',
    rating: 4.1,
    reviewCount: 203,
    viewCount: 15600,
  },
  {
    id: '5',
    title: 'Office Shenanigans',
    poster: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    description: 'When the boss goes missing, employees turn the office into their playground.',
    releaseDate: '2024-03-22',
    genre: 'Comedy',
    rating: 3.8,
    reviewCount: 145,
    viewCount: 11200,
  },

  // Drama Movies
  {
    id: '6',
    title: 'Echoes of Tomorrow',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    description: 'A powerful drama about family, loss, and the strength to rebuild.',
    releaseDate: '2024-02-14',
    genre: 'Drama',
    rating: 4.7,
    reviewCount: 342,
    viewCount: 22100,
  },
  {
    id: '7',
    title: 'The Silent Shore',
    poster: posterImage,
  banner: bannerImage,
    description: 'A contemplative journey about finding peace after trauma.',
    releaseDate: '2024-01-25',
    genre: 'Drama',
    rating: 4.3,
    reviewCount: 178,
    viewCount: 13400,
  },

  // Romance Movies
  {
    id: '8',
    title: 'Love in Paris',
     poster: posterImage,
  banner: bannerImage,
    description: 'A whirlwind romance unfolds in the city of lights.',
    releaseDate: '2024-02-14',
    genre: 'Romance',
    rating: 4.0,
    reviewCount: 267,
    viewCount: 18900,
  },

  // Thriller Movies
  {
    id: '9',
    title: 'Dark Web',
     poster: posterImage,
  banner: bannerImage,
    description: 'A cybersecurity expert uncovers a conspiracy that threatens national security.',
    releaseDate: '2024-03-08',
    genre: 'Thriller',
    rating: 4.4,
    reviewCount: 198,
    viewCount: 16700,
  },

  // Sci-Fi Movies
  {
    id: '10',
    title: 'Quantum Realm',
    poster: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=600&fit=crop',
    description: 'Scientists discover a parallel dimension with dangerous consequences.',
    releaseDate: '2024-04-12',
    genre: 'Sci-Fi',
    rating: 4.6,
    reviewCount: 289,
    viewCount: 24300,
  },

  // Animation Movies
  {
    id: '11',
    title: 'Sky Pirates',
    poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
    description: 'Animated adventure of brave sky pirates searching for legendary treasure.',
    releaseDate: '2024-03-30',
    genre: 'Animation',
    rating: 4.2,
    reviewCount: 412,
    viewCount: 31200,
  },

  // Horror Movies
  {
    id: '12',
    title: 'Midnight Manor',
    poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&h=600&fit=crop',
    description: 'A family inherits a mansion with a terrifying secret.',
    releaseDate: '2024-10-31',
    genre: 'Horror',
    rating: 3.7,
    reviewCount: 134,
    viewCount: 9800,
  },
  // ... keep all other movies exactly the same as your TS or JS version
];

// Reviews
export const mockReviews = [
  {
    id: '1',
    movieId: '1',
    reviewerName: 'CinemaCritic92',
    reviewTitle: 'Visually Stunning Cyberpunk Masterpiece',
    content: 'Neon Warriors delivers an incredible visual feast with outstanding action sequences. The world-building is phenomenal and the characters are well-developed.',
    rating: 5,
    thumbsUp: 45,
    thumbsDown: 3,
    date: '2024-03-20',
  },
  {
    id: '2',
    movieId: '1',
    reviewerName: 'ActionFan2024',
    reviewTitle: 'Great Action, Weak Plot',
    content: 'While the action scenes are top-notch, the plot feels predictable. Still worth watching for the spectacular visuals.',
    rating: 4,
    thumbsUp: 23,
    thumbsDown: 8,
    date: '2024-03-18',
  },
  {
    id: '3',
    movieId: '6',
    reviewerName: 'DramaLover',
    reviewTitle: 'Emotionally Powerful',
    content: 'Echoes of Tomorrow touched my heart deeply. The performances are outstanding and the story is beautifully crafted.',
    rating: 5,
    thumbsUp: 67,
    thumbsDown: 2,
    date: '2024-02-16',
  },


];

// Helper functions
export const getMoviesByGenre = () => {
  const moviesByGenre = {};
  genres.forEach(genre => {
    moviesByGenre[genre] = mockMovies.filter(movie => movie.genre === genre);
  });
  return moviesByGenre;
};

export const getReviewsForMovie = (movieId) => {
  return mockReviews.filter(review => review.movieId === movieId);
};

