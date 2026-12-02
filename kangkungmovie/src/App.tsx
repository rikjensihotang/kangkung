import { useCallback, useEffect, useState } from 'react';
import { findMovieBySlug } from './data/movies';
import { AppPreferences, DEFAULT_PREFERENCES, NavTab } from './types/navigation';
import { WatchlistProvider, useWatchlist } from './context/WatchlistContext';
import { CatalogPage } from './components/CatalogPage';
import { MovieDetailPage } from './components/MovieDetailPage';
import { BottomNavBar } from './components/BottomNavBar';

const PREFS_STORAGE_KEY = 'kangkungmovie_prefs';

type RouteState =
  | { page: 'catalog' }
  | { page: 'detail'; slug: string; autoPlay?: boolean };

function parsePathname(pathname: string): RouteState {
  const match = pathname.match(/^\/movie\/([^/]+)\/?$/);
  if (match && match[1]) {
    return { page: 'detail', slug: decodeURIComponent(match[1]) };
  }
  return { page: 'catalog' };
}

function loadPreferences(): AppPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<AppPreferences>;
    return {
      glassTheme: parsed.glassTheme === 'dark' ? 'dark' : 'aqua',
      subtitle:
        parsed.subtitle === 'en' || parsed.subtitle === 'off' ? parsed.subtitle : 'id',
      isProActive: Boolean(parsed.isProActive),
      redeemedCode: typeof parsed.redeemedCode === 'string' ? parsed.redeemedCode : null,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function AppContent() {
  const [route, setRoute] = useState<RouteState>(() => parsePathname(window.location.pathname));
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [preferences, setPreferences] = useState<AppPreferences>(loadPreferences);
  const { watchlistIds, toastMessage, showToast } = useWatchlist();

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToCatalog = useCallback((targetTab?: NavTab) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute({ page: 'catalog' });
    if (targetTab) {
      setActiveTab(targetTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToMovie = useCallback((slug: string, options?: { autoPlay?: boolean }) => {
    const targetPath = `/movie/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute({ page: 'detail', slug, autoPlay: options?.autoPlay });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectNavTab = useCallback(
    (tab: NavTab) => {
      setActiveTab(tab);
      if (route.page !== 'catalog') {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setRoute({ page: 'catalog' });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route.page]
  );

  const handleUpdatePreferences = useCallback(
    (patch: Partial<AppPreferences>) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
      showToast('Pengaturan disimpan');
    },
    [showToast]
  );

  const handleResetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    showToast('Pengaturan dikembalikan ke bawaan');
  }, [showToast]);

  const activeMovie = route.page === 'detail' ? findMovieBySlug(route.slug) : undefined;
  const isDetailView = route.page === 'detail' && Boolean(activeMovie);

  useEffect(() => {
    if (activeMovie) {
      document.title = `${activeMovie.title} (${activeMovie.year}) — kangkungmovie`;
    } else {
      document.title = 'kangkungmovie — Katalog Film & Streaming Sinematik';
    }
  }, [activeMovie]);

  return (
    <>
      {isDetailView && activeMovie ? (
        <MovieDetailPage
          movie={activeMovie}
          initialAutoPlay={Boolean(route.autoPlay)}
          subtitlePreference={preferences.subtitle}
          onBackToCatalog={() => navigateToCatalog()}
          onGoHome={() => navigateToCatalog('home')}
          onSelectMovie={(slug) => navigateToMovie(slug)}
        />
      ) : (
        <CatalogPage
          activeTab={activeTab}
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
          onResetPreferences={handleResetPreferences}
          onSelectTab={handleSelectNavTab}
          onSelectMovie={navigateToMovie}
        />
      )}

      {/* Floating Frosted Glass Pill Bottom Navigation Bar */}
      <BottomNavBar
        activeTab={isDetailView ? null : activeTab}
        watchlistCount={watchlistIds.length}
        onSelectTab={handleSelectNavTab}
      />

      {/* Non-intrusive Toast feedback positioned cleanly above the floating bottom pill */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/20 bg-[#0C1821]/92 px-5 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <WatchlistProvider>
      <AppContent />
    </WatchlistProvider>
  );
}
