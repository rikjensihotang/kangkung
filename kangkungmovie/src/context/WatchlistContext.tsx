import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { MOVIES } from '../data/movies';

const STORAGE_KEY = 'kangkungmovie_watchlist';

interface WatchlistContextValue {
  watchlistIds: string[];
  isInWatchlist: (movieId: string) => boolean;
  toggleWatchlist: (movieId: string) => void;
  removeFromWatchlist: (movieId: string) => void;
  clearWatchlist: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

function loadInitialWatchlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(MOVIES.map((m) => m.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [watchlistIds, setWatchlistIds] = useState<string[]>(loadInitialWatchlist);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlistIds));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [watchlistIds]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const isInWatchlist = useCallback(
    (movieId: string) => watchlistIds.includes(movieId),
    [watchlistIds]
  );

  const toggleWatchlist = useCallback(
    (movieId: string) => {
      const movie = MOVIES.find((m) => m.id === movieId);
      setWatchlistIds((prev) => {
        const exists = prev.includes(movieId);
        if (exists) {
          showToast(movie ? `${movie.title} dihapus dari Watchlist` : 'Dihapus dari Watchlist');
          return prev.filter((id) => id !== movieId);
        }
        showToast(movie ? `${movie.title} disimpan ke Watchlist` : 'Disimpan ke Watchlist');
        return [movieId, ...prev];
      });
    },
    [showToast]
  );

  const removeFromWatchlist = useCallback(
    (movieId: string) => {
      const movie = MOVIES.find((m) => m.id === movieId);
      setWatchlistIds((prev) => prev.filter((id) => id !== movieId));
      showToast(movie ? `${movie.title} dihapus dari Watchlist` : 'Dihapus dari Watchlist');
    },
    [showToast]
  );

  const clearWatchlist = useCallback(() => {
    setWatchlistIds([]);
    showToast('Watchlist dikosongkan');
  }, [showToast]);

  return (
    <WatchlistContext.Provider
      value={{
        watchlistIds,
        isInWatchlist,
        toggleWatchlist,
        removeFromWatchlist,
        clearWatchlist,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextValue {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error('useWatchlist must be used inside WatchlistProvider');
  }
  return ctx;
}
