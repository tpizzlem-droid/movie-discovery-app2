"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { movies as allMovies, categories, getAllActors } from "@/lib/movies";
const MovieContext = createContext(undefined);
const LIKED_STORAGE_KEY = "movie-app-liked";
const WATCH_LATER_STORAGE_KEY = "movie-app-watch-later";
export function MovieProvider({ children }) {
    const [likedMovies, setLikedMovies] = useState(new Set());
    const [watchLaterMovies, setWatchLaterMovies] = useState(new Set());
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedActor, setSelectedActor] = useState("All");
    const [isHydrated, setIsHydrated] = useState(false);
    const actors = getAllActors();
    // Load from localStorage on mount
    useEffect(() => {
        const storedLiked = localStorage.getItem(LIKED_STORAGE_KEY);
        const storedWatchLater = localStorage.getItem(WATCH_LATER_STORAGE_KEY);
        if (storedLiked) {
            setLikedMovies(new Set(JSON.parse(storedLiked)));
        }
        if (storedWatchLater) {
            setWatchLaterMovies(new Set(JSON.parse(storedWatchLater)));
        }
        setIsHydrated(true);
    }, []);
    // Save to localStorage when state changes
    useEffect(() => {
        if (isHydrated) {
            localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify([...likedMovies]));
        }
    }, [likedMovies, isHydrated]);
    useEffect(() => {
        if (isHydrated) {
            localStorage.setItem(WATCH_LATER_STORAGE_KEY, JSON.stringify([...watchLaterMovies]));
        }
    }, [watchLaterMovies, isHydrated]);
    const filteredMovies = allMovies.filter(movie => {
        const matchesSearch = searchQuery === "" ||
            movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            movie.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            movie.actors.some(actor => actor.toLowerCase().includes(searchQuery.toLowerCase())) ||
            movie.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = selectedCategory === "All" || movie.category === selectedCategory;
        const matchesActor = selectedActor === "All" ||
            movie.actors.some(actor => actor === selectedActor);
        return matchesSearch && matchesCategory && matchesActor;
    });
    const toggleLike = useCallback((movieId) => {
        setLikedMovies(prev => {
            const newSet = new Set(prev);
            if (newSet.has(movieId)) {
                newSet.delete(movieId);
            }
            else {
                newSet.add(movieId);
            }
            return newSet;
        });
    }, []);
    const toggleWatchLater = useCallback((movieId) => {
        setWatchLaterMovies(prev => {
            const newSet = new Set(prev);
            if (newSet.has(movieId)) {
                newSet.delete(movieId);
            }
            else {
                newSet.add(movieId);
            }
            return newSet;
        });
    }, []);
    const isLiked = useCallback((movieId) => likedMovies.has(movieId), [likedMovies]);
    const isWatchLater = useCallback((movieId) => watchLaterMovies.has(movieId), [watchLaterMovies]);
    const getLikedMovies = useCallback(() => {
        return allMovies.filter(movie => likedMovies.has(movie.id));
    }, [likedMovies]);
    const getWatchLaterMovies = useCallback(() => {
        return allMovies.filter(movie => watchLaterMovies.has(movie.id));
    }, [watchLaterMovies]);
    const getMovieById = useCallback((id) => {
        return allMovies.find(movie => movie.id === id);
    }, []);
    return (<MovieContext.Provider value={{
            movies: allMovies,
            filteredMovies,
            likedMovies,
            watchLaterMovies,
            searchQuery,
            selectedCategory,
            selectedActor,
            setSearchQuery,
            setSelectedCategory,
            setSelectedActor,
            toggleLike,
            toggleWatchLater,
            isLiked,
            isWatchLater,
            getLikedMovies,
            getWatchLaterMovies,
            categories,
            actors,
            getMovieById,
        }}>
      {children}
    </MovieContext.Provider>);
}
export function useMovies() {
    const context = useContext(MovieContext);
    if (context === undefined) {
        throw new Error("useMovies must be used within a MovieProvider");
    }
    return context;
}
