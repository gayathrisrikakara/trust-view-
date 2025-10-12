import React, { createContext, useContext, useReducer } from 'react';
import { mockReviews } from '@/data/mockData'; // ✅ Removed Movie, Review imports

// Initial State
const initialState = {
  currentUser: null,
  selectedMovie: null,
  reviews: mockReviews, // preloaded reviews
  isLoggedIn: false,
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        currentUser: {
          username: action.payload.username,
          selectedLanguage: 'en',
        },
        isLoggedIn: true,
      };

    case 'LOGOUT':
      return {
        ...state,
        currentUser: null,
        isLoggedIn: false,
      };

    case 'SET_LANGUAGE':
      return {
        ...state,
        currentUser: state.currentUser
          ? { ...state.currentUser, selectedLanguage: action.payload }
          : null,
      };

    case 'SELECT_MOVIE':
      return {
        ...state,
        selectedMovie: action.payload,
      };

    case 'ADD_REVIEW':
      return {
        ...state,
        reviews: [action.payload, ...state.reviews],
      };

    case 'UPDATE_REVIEW_VOTES':
      return {
        ...state,
        reviews: state.reviews.map((review) =>
          review.id === action.payload.reviewId
            ? {
                ...review,
                [action.payload.type]: review[action.payload.type] + 1,
              }
            : review
        ),
      };

    default:
      return state;
  }
};

// Context
const AppContext = createContext(null);

// Provider Component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook to use App Context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
