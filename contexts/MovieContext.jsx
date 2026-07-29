'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { movies as initialMovies } from '@/lib/movie-data';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies] = useState(initialMovies);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedActors, setSelectedActors] = useState([]);
  const [likedMovies, setLikedMovies] = useState(new Set());
  const [watchLaterMovies, setWatchLaterMovies] = useState(new Set());

  // Extract unique categories and actors
  const categories = useMemo(() => {
    const cats = new Set();
    movies.forEach(movie => cats.add(movie.category));
    return Array.from(cats).sort();
  }, [movies]);

  const actors = useMemo(() => {
    const acts = new Set();
    movies.forEach(movie => {
      movie.actors.forEach(actor => acts.add(actor));
    });
    return Array.from(acts).sort();
  }, [movies]);

  // Filter movies based on search and filters
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      // Search by title
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category filter (OR logic - matches any selected category)
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(movie.category);
      
      // Actor filter (OR logic - matches any selected actor)
      const matchesActor = selectedActors.length === 0 || 
        selectedActors.some(actor => movie.actors.includes(actor));
      
      // Return movie if it matches search AND category AND actor
      return matchesSearch && matchesCategory && matchesActor;
    });
  }, [movies, searchTerm, selectedCategories, selectedActors]);

  // Toggle like
  const toggleLike = useCallback((movieId) => {
    setLikedMovies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(movieId)) {
        newSet.delete(movieId);
      } else {
        newSet.add(movieId);
      }
      return newSet;
    });
  }, []);

  // Toggle watch later
  const toggleWatchLater = useCallback((movieId) => {
    setWatchLaterMovies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(movieId)) {
        newSet.delete(movieId);
      } else {
        newSet.add(movieId);
      }
      return newSet;
    });
  }, []);

  // Update search
  const updateSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  // Toggle category selection
  const toggleCategory = useCallback((category) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  }, []);

  // Toggle actor selection
  const toggleActor = useCallback((actor) => {
    setSelectedActors(prev => {
      if (prev.includes(actor)) {
        return prev.filter(a => a !== actor);
      } else {
        return [...prev, actor];
      }
    });
  }, []);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedCategories([]);
    setSelectedActors([]);
  }, []);

  const value = {
    movies,
    filteredMovies,
    searchTerm,
    selectedCategories,
    selectedActors,
    categories,
    actors,
    likedMovies,
    watchLaterMovies,
    toggleLike,
    toggleWatchLater,
    updateSearch,
    toggleCategory,
    toggleActor,
    clearFilters
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within MovieProvider');
  }
  return context;
};
