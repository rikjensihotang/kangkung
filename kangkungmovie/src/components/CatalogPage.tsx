import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Clapperboard,
  Crosshair,
  Crown,
  Film,
  Flame,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Subtitles,
  Swords,
  Theater,
  Trash2,
  X,
} from 'lucide-react';
import { HERO_SHOWCASE_MOVIES, MOVIES } from '../data/movies';
import { GenreCategory, Movie, SortOption } from '../types/movie';
import {
  AppPreferences,
  GlassThemePreset,
  NavTab,
  SubtitlePreference,
} from '../types/navigation';
import { useWatchlist } from '../context/WatchlistContext';
import { MovieArtwork } from './MovieArtwork';
import { HeroShowcaseCarousel } from './HeroShowcaseCarousel';

interface CatalogPageProps {
  activeTab: NavTab;
  preferences: AppPreferences;
  onUpdatePreferences: (patch: Partial<AppPreferences>) => void;
  onResetPreferences: () => void;
  onSelectTab: (tab: NavTab) => void;
  onSelectMovie: (slug: string, options?: { autoPlay?: boolean }) => void;
}

const GENRE_FILTERS: {
  id: GenreCategory;
  label: string;
  icon: typeof Flame;
}[] = [
  { id: 'All', label: 'Trending', icon: Flame },
  { id: 'Sci-Fi', label: 'Sci-Fi', icon: Sparkles },
  { id: 'Action', label: 'Action', icon: Swords },
  { id: 'Drama', label: 'Drama', icon: Theater },
  { id: 'Thriller', label: 'Thriller', icon: Crosshair },
  { id: 'Animation', label: 'Animation', icon: Clapperboard },
  { id: 'Crime', label: 'Crime', icon: ShieldAlert },
];

const BRAND_LOGO_SRC =
  '/assets/aistudio/Red_and_Beige_Simple_Vintage_Christmas_Gift_Instagram_Post__1___1__1f61350f.png';

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'trending', label: 'Trending' },
  { id: 'year', label: 'Terbaru' },
  { id: 'rating', label: 'Top Rating' },
  { id: 'adult', label: '18 Rated' },
];

const QUICK_SEARCH_TERMS = [
  'Christopher Nolan',
  'Denis Villeneuve',
  'Sci-Fi',
  '2023',
  'Thriller',
  'Drama',
];

export function CatalogPage({
  activeTab,
  preferences,
  onUpdatePreferences,
  onResetPreferences,
  onSelectTab,
  onSelectMovie,
}: CatalogPageProps) {
  const { watchlistIds, isInWatchlist, toggleWatchlist, clearWatchlist, showToast } = useWatchlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<GenreCategory>('All');
  const [explorerGenre, setExplorerGenre] = useState<Exclude<GenreCategory, 'All'>>('Sci-Fi');
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  const [redeemInput, setRedeemInput] = useState('');
  const [redeemFeedback, setRedeemFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const handleRedeemCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = redeemInput.trim().toUpperCase();
    if (!cleaned) {
      setRedeemFeedback({ type: 'error', text: 'Silakan masukkan kode unik terlebih dahulu.' });
      return;
    }
    if (cleaned.length < 5) {
      setRedeemFeedback({
        type: 'error',
        text: 'Kode redeem tidak valid. Hubungi kami lewat WhatsApp untuk mendapatkan kode aktif.',
      });
      return;
    }
    onUpdatePreferences({ isProActive: true, redeemedCode: cleaned });
    setRedeemInput('');
    setRedeemFeedback({
      type: 'success',
      text: `Kode ${cleaned} berhasil ditukar. Pro Version kini aktif!`,
    });
    showToast('Pro Version berhasil diaktifkan');
  };

  useEffect(() => {
    if (activeTab === 'search') {
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    }
  }, [activeTab]);

  const homeMovies = useMemo(() => {
    const list = MOVIES.filter((movie) => {
      if (sortBy === 'adult' && !movie.isAdultRated) return false;
      if (selectedGenre === 'All') return true;
      return (
        movie.primaryCategory === selectedGenre ||
        movie.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating || a.trendingRank - b.trendingRank;
      if (sortBy === 'year') return b.year - a.year || b.rating - a.rating;
      return a.trendingRank - b.trendingRank;
    });
  }, [selectedGenre, sortBy]);

  const genreExplorerMovies = useMemo(() => {
    return MOVIES.filter(
      (movie) =>
        movie.primaryCategory === explorerGenre ||
        movie.genres.some((g) => g.toLowerCase() === explorerGenre.toLowerCase())
    ).sort((a, b) => b.rating - a.rating);
  }, [explorerGenre]);

  const savedMovies = useMemo(() => {
    return watchlistIds
      .map((id) => MOVIES.find((m) => m.id === id))
      .filter((m): m is Movie => Boolean(m));
  }, [watchlistIds]);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MOVIES;
    return MOVIES.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query) ||
        movie.director.toLowerCase().includes(query) ||
        movie.country.toLowerCase().includes(query) ||
        movie.genres.some((g) => g.toLowerCase().includes(query)) ||
        String(movie.year).includes(query)
    );
  }, [searchQuery]);

  const [activeHeroMovie, setActiveHeroMovie] = useState<Movie>(HERO_SHOWCASE_MOVIES[0]);

  const heroMovies = useMemo(() => {
    const pool =
      sortBy === 'adult'
        ? MOVIES.filter((m) => m.isAdultRated)
        : HERO_SHOWCASE_MOVIES;

    return [...pool].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating || a.trendingRank - b.trendingRank;
      if (sortBy === 'year') return b.year - a.year || b.rating - a.rating;
      return a.trendingRank - b.trendingRank;
    });
  }, [sortBy]);

  const isDarkCatalog = preferences.glassTheme === 'dark';

  const outerBgClass = isDarkCatalog
    ? 'bg-[linear-gradient(155deg,#07090E_0%,#0C1018_52%,#121824_100%)]'
    : 'bg-[linear-gradient(125deg,#253F56_0%,#476F8E_48%,#749CB8_100%)]';

  const sortLabel =
    sortBy === 'year'
      ? 'Terbaru'
      : sortBy === 'rating'
        ? 'Top Rating'
        : sortBy === 'adult'
          ? '18 Rated'
          : 'Trending';

  const sectionHeading =
    selectedGenre === 'All' ? `${sortLabel} in Cinema` : `${sortLabel} · ${selectedGenre}`;

  const handleResetHome = () => {
    setSelectedGenre('All');
    setSortBy('trending');
    onSelectTab('home');
  };

  const handleSelectTopSort = (option: SortOption) => {
    setSortBy(option);
    if (activeTab !== 'home') {
      onSelectTab('home');
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden ${outerBgClass} text-white transition-colors duration-500`}
    >
      {/* Fluid Liquid Glass Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {!isDarkCatalog ? (
          <>
            {/* Sunlit cool sky highlight on right */}
            <div className="absolute -top-28 -right-24 h-[560px] w-[560px] rounded-full bg-[#A8D4EE]/35 blur-[130px]" />
            {/* Deep oceanic slate anchor top-left */}
            <div className="absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-[#122638]/55 blur-[120px]" />
            {/* Warm fluid coral-amber optical bloom refracting behind glass */}
            <div
              className="absolute top-[18%] left-1/2 h-[420px] w-[540px] -translate-x-1/2 rounded-full opacity-32 blur-[125px] transition-colors duration-700"
              style={{
                background: `radial-gradient(circle, ${activeHeroMovie.accentHex} 0%, #EB6B38 45%, transparent 72%)`,
              }}
            />
            {/* Subtle luminous aqua caustic sweep at bottom */}
            <div className="absolute bottom-[-140px] left-[22%] h-[420px] w-[620px] rounded-full bg-[#7EC4E0]/25 blur-[130px]" />
          </>
        ) : (
          <>
            {/* Restrained obsidian dark-mode cinema glow synced to active poster */}
            <div
              className="absolute top-[12%] left-1/2 h-[380px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-[140px] transition-colors duration-700"
              style={{
                background: `radial-gradient(circle, ${activeHeroMovie.accentHex} 0%, transparent 72%)`,
              }}
            />
            <div className="absolute bottom-[-160px] left-1/2 h-[320px] w-[540px] -translate-x-1/2 rounded-full bg-slate-700/15 blur-[130px]" />
          </>
        )}
      </div>

      {/* Full-bleed Open Content Canvas (No outer box frame!) */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-5 pb-32 sm:px-7 sm:pt-7 lg:px-10 lg:pt-8">
        {/* Top Bar: Centered Brand Logo + Evenly Spaced Plain Text Navigation */}
        <header className="flex flex-col items-center gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleResetHome();
            }}
            aria-label="kangkungmovie Beranda"
            className="group relative inline-flex h-6 w-[104px] items-center justify-center overflow-hidden shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-7 sm:w-[120px]"
          >
            <img
              src={BRAND_LOGO_SRC}
              alt="kangkungmovie"
              className="h-auto w-full max-w-none object-cover object-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Evenly Spaced Plain Typography Top Navigation */}
          <nav
            aria-label="Urutan Katalog Utama"
            className="flex w-full max-w-[440px] items-center justify-between sm:max-w-[500px]"
          >
            {SORT_OPTIONS.map((option) => {
              const isActive = activeTab === 'home' && sortBy === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectTopSort(option.id)}
                  aria-pressed={isActive}
                  className={`py-1 tracking-[-0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    isActive
                      ? 'font-display text-[15px] font-bold text-white sm:text-[17px]'
                      : 'text-sm font-medium text-white/55 hover:text-white/90 sm:text-[15px]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </nav>
        </header>

        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <>
            {/* Frameless Swipeable 3D Stacked Hero Showcase Banner */}
            <HeroShowcaseCarousel
              movies={heroMovies}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={toggleWatchlist}
              onOpenDetail={(slug) => onSelectMovie(slug)}
              onPlayNow={(slug) => onSelectMovie(slug, { autoPlay: true })}
              onActiveMovieChange={setActiveHeroMovie}
            />

            {/* Quick Genre Filter Strip (Liquid Glass pills) */}
            <section aria-label="Filter Genre" className="mt-7">
              <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
                {GENRE_FILTERS.map((item) => {
                  const Icon = item.icon;
                  const isActive = selectedGenre === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedGenre(item.id)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 ${
                        isActive
                          ? 'liquid-glass-active-pill text-white'
                          : 'liquid-glass-button text-white/85 hover:text-white hover:brightness-110'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Catalog Section Header */}
            <section aria-label="Katalog Film" className="mt-7">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-3 min-w-0">
                  <h1 className="font-display text-xl font-semibold tracking-tight text-white truncate sm:text-2xl">
                    {sectionHeading}
                  </h1>
                  <span className="text-xs font-medium tabular-nums text-white/75 whitespace-nowrap shrink-0">
                    {homeMovies.length} film
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
                {homeMovies.map((movie) => (
                  <MoviePosterCard
                    key={movie.id}
                    movie={movie}
                    saved={isInWatchlist(movie.id)}
                    onOpenDetail={() => onSelectMovie(movie.slug)}
                    onToggleWatchlist={() => toggleWatchlist(movie.id)}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {/* TAB 2: GENRES */}
        {activeTab === 'genres' && (
          <section aria-label="Jelajahi Genre" className="mt-6">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Genres
              </h1>
              <p className="mt-1 text-sm text-white/75">
                Pilih kategori untuk menelusuri koleksi film blockbuster berdasarkan genre.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {GENRE_FILTERS.filter(
                (g): g is { id: Exclude<GenreCategory, 'All'>; label: string; icon: typeof Flame } =>
                  g.id !== 'All'
              ).map((item) => {
                const Icon = item.icon;
                const isSelected = explorerGenre === item.id;
                const count = MOVIES.filter(
                  (m) =>
                    m.primaryCategory === item.id ||
                    m.genres.some((g) => g.toLowerCase() === item.id.toLowerCase())
                ).length;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setExplorerGenre(item.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'border-cyan-100/75 bg-white/28 shadow-[0_12px_30px_rgba(8,28,40,0.24),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-xl'
                        : 'border-white/20 bg-white/[0.1] backdrop-blur-md hover:border-white/35 hover:bg-white/[0.18]'
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="mt-4">
                      <p className="font-display text-base font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-white/70">{count} film</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                  Koleksi {explorerGenre}
                </h2>
                <span className="text-xs font-medium tabular-nums text-white/75">
                  {genreExplorerMovies.length} film
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
                {genreExplorerMovies.map((movie) => (
                  <MoviePosterCard
                    key={movie.id}
                    movie={movie}
                    saved={isInWatchlist(movie.id)}
                    onOpenDetail={() => onSelectMovie(movie.slug)}
                    onToggleWatchlist={() => toggleWatchlist(movie.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: WATCHLIST */}
        {activeTab === 'watchlist' && (
          <section aria-label="Daftar Watchlist" className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Watchlist
                </h1>
                <p className="mt-1 text-sm tabular-nums text-white/75">
                  {savedMovies.length} film tersimpan secara lokal di browser Anda
                </p>
              </div>

              {savedMovies.length > 0 && (
                <button
                  type="button"
                  onClick={clearWatchlist}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-rose-300/60 hover:bg-rose-500/20 hover:text-rose-100 whitespace-nowrap"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kosongkan</span>
                </button>
              )}
            </div>

            {savedMovies.length === 0 ? (
              <div className="liquid-glass-surface mt-6 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <Bookmark className="h-6 w-6" />
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-white">
                  Watchlist Anda masih kosong
                </p>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/75">
                  Tekan tombol <span className="font-semibold text-white">+</span> pada kartu
                  poster atau halaman detail film untuk menyimpannya ke daftar tonton Anda.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTab('home')}
                  className="mt-6 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#08131D] transition-transform duration-150 hover:scale-[1.02] hover:bg-cyan-50 whitespace-nowrap"
                >
                  Jelajahi Katalog
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
                {savedMovies.map((movie) => (
                  <MoviePosterCard
                    key={movie.id}
                    movie={movie}
                    saved={true}
                    onOpenDetail={() => onSelectMovie(movie.slug)}
                    onToggleWatchlist={() => toggleWatchlist(movie.id)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: SEARCH */}
        {activeTab === 'search' && (
          <section aria-label="Pencarian Film" className="mt-6">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Search
              </h1>
              <p className="mt-1 text-sm text-white/75">
                Temukan film berdasarkan judul, sutradara, genre, atau tahun rilis secara real-time.
              </p>
            </div>

            <div className="mt-5 max-w-2xl">
              <label htmlFor="tab-movie-search" className="sr-only">
                Cari film di kangkungmovie
              </label>
              <div className="relative flex items-center rounded-full border border-white/25 bg-[#0C1821]/70 px-5 py-3 shadow-inner backdrop-blur-xl transition-colors focus-within:border-white/55 focus-within:bg-[#0C1821]/88">
                <Search className="h-4 w-4 shrink-0 text-cyan-100/80" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  id="tab-movie-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Oppenheimer, Interstellar, Nolan, Sci-Fi..."
                  className="ml-3 w-full bg-transparent text-sm text-white placeholder:text-slate-300/70 focus:outline-none sm:text-base"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus kata kunci pencarian"
                    className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Quick filter suggestions */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {QUICK_SEARCH_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(term)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      searchQuery.toLowerCase() === term.toLowerCase()
                        ? 'border-white/60 bg-white text-[#08131D]'
                        : 'border-white/20 bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-lg font-semibold text-white">
                  {searchQuery.trim()
                    ? `Hasil untuk "${searchQuery.trim()}"`
                    : 'Semua Film di Katalog'}
                </h2>
                <span className="text-xs font-medium tabular-nums text-white/75">
                  {searchResults.length} film
                </span>
              </div>

              {searchResults.length === 0 ? (
                <div className="liquid-glass-surface mt-5 flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                    <Film className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    Film tidak ditemukan
                  </p>
                  <p className="mt-1 max-w-md text-sm text-white/75">
                    Coba kata kunci lain seperti judul film, nama sutradara, atau tahun rilis.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#08131D] transition-colors hover:bg-cyan-50 whitespace-nowrap"
                  >
                    Reset Pencarian
                  </button>
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
                  {searchResults.map((movie) => (
                    <MoviePosterCard
                      key={movie.id}
                      movie={movie}
                      saved={isInWatchlist(movie.id)}
                      onOpenDetail={() => onSelectMovie(movie.slug)}
                      onToggleWatchlist={() => toggleWatchlist(movie.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 5: SETTINGS */}
        {activeTab === 'settings' && (
          <section aria-label="Pengaturan Aplikasi" className="mt-6 max-w-2xl">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Settings
              </h1>
              <p className="mt-1 text-sm text-white/75">
                Kelola Pro Version, nuansa Liquid Glass, subtitle, dan data lokal Anda.
              </p>
            </div>

            {/* Pro Version & Redeem Code Card */}
            <div className="liquid-glass-surface mt-6 rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/45 bg-amber-400/20 text-amber-300">
                    <Crown className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-white sm:text-lg">
                      Pro Version
                    </h2>
                    <p className="mt-0.5 text-xs text-white/75">
                      {preferences.isProActive
                        ? `Status Aktif · Kode ${preferences.redeemedCode ?? 'PRO'}`
                        : 'Aktifkan akses penuh tanpa batas dengan menukarkan kode unik Anda.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form: Masukkan kode unik + Redeem */}
              <form onSubmit={handleRedeemCode} className="mt-5 flex flex-col gap-3">
                <label
                  htmlFor="pro-redeem-code"
                  className="text-xs font-medium tracking-[0.01em] text-white/85 sm:text-sm"
                >
                  Masukkan kode unik
                </label>

                <input
                  id="pro-redeem-code"
                  type="text"
                  value={redeemInput}
                  onChange={(e) => {
                    setRedeemInput(e.target.value);
                    if (redeemFeedback) setRedeemFeedback(null);
                  }}
                  placeholder="Contoh: KANGKUNGPRO26"
                  autoComplete="off"
                  className="w-full rounded-xl border border-white/25 bg-[#0C1821]/55 px-4 py-3 text-sm font-medium tracking-wider text-white uppercase placeholder:normal-case placeholder:tracking-normal placeholder:text-white/45 backdrop-blur-xl transition-colors focus:border-white/60 focus:bg-[#0C1821]/75 focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#08131D] shadow-[0_10px_28px_rgba(6,20,34,0.28)] transition-transform duration-150 hover:scale-[1.01] hover:bg-cyan-50 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Redeem
                </button>

                {redeemFeedback && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${
                      redeemFeedback.type === 'success' ? 'text-emerald-300' : 'text-amber-200'
                    }`}
                  >
                    {redeemFeedback.text}
                  </p>
                )}
              </form>

              {/* Direct WhatsApp Contact Link */}
              <div className="mt-5 border-t border-white/15 pt-4">
                <a
                  href="https://wa.me/6285117176443?text=Halo%20admin%20kangkungmovie%2C%20saya%20ingin%20mendapatkan%20kode%20redeem%20Pro%20Version."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.19-1.24-6.19-3.51-8.41Zm-8.46 18.35h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.86-9.93 9.86Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                  </span>
                  <span>Kontak kami untuk dapat kode redeem</span>
                </a>
              </div>
            </div>

            <div className="liquid-glass-surface mt-5 divide-y divide-white/15 overflow-hidden rounded-2xl">
              {/* Liquid Glass Theme Preset */}
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Nuansa Katalog Glass
                  </p>
                  <p className="mt-0.5 text-xs text-white/70">
                    Pilih tampilan Aqua Frosted atau Dark Mode.
                  </p>
                </div>
                <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-[#0C1821]/75 p-1">
                  {(
                    [
                      { id: 'aqua', label: 'Aqua Frosted' },
                      { id: 'dark', label: 'Dark Mode' },
                    ] as { id: GlassThemePreset; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdatePreferences({ glassTheme: opt.id })}
                      aria-pressed={preferences.glassTheme === opt.id}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        preferences.glassTheme === opt.id
                          ? 'bg-white text-[#08131D]'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Default Subtitle */}
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Subtitles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      Subtitle Pilihan
                    </p>
                    <p className="mt-0.5 text-xs text-white/70">
                      Bahasa teks terjemahan yang diprioritaskan pada pemutar.
                    </p>
                  </div>
                </div>
                <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-[#0C1821]/75 p-1">
                  {(
                    [
                      { id: 'id', label: 'Indonesia' },
                      { id: 'en', label: 'English' },
                      { id: 'off', label: 'Off' },
                    ] as { id: SubtitlePreference; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdatePreferences({ subtitle: opt.id })}
                      aria-pressed={preferences.subtitle === opt.id}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        preferences.subtitle === opt.id
                          ? 'bg-white text-[#08131D]'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Local Storage Management */}
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Data Watchlist Lokal
                  </p>
                  <p className="mt-0.5 text-xs tabular-nums text-white/70">
                    Saat ini terdapat {watchlistIds.length} film tersimpan di perangkat ini.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={watchlistIds.length === 0}
                    onClick={clearWatchlist}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-rose-300/60 hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hapus Watchlist</span>
                  </button>
                  <button
                    type="button"
                    onClick={onResetPreferences}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Quiet Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/65 sm:flex-row">
          <span className="relative inline-flex h-5 w-[108px] items-center overflow-hidden opacity-85">
            <img
              src={BRAND_LOGO_SRC}
              alt="kangkungmovie"
              className="h-auto w-full max-w-none object-cover object-center"
            />
          </span>
          <p>Katalog film dummy interaktif · Watchlist tersimpan lokal di browser Anda</p>
        </footer>
      </div>
    </div>
  );
}

function MoviePosterCard({
  movie,
  saved,
  onOpenDetail,
  onToggleWatchlist,
}: {
  movie: Movie;
  saved: boolean;
  onOpenDetail: () => void;
  onToggleWatchlist: () => void;
}) {
  return (
    <article className="group flex flex-col">
      {/* Vertical 2:3 Poster Frame */}
      <div
        onClick={onOpenDetail}
        role="link"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail();
          }
        }}
        aria-label={`Buka detail film ${movie.title}`}
        className="relative aspect-[2/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-[#0D131B] shadow-[0_10px_28px_rgba(8,18,28,0.24)] transition-transform duration-200 ease-out group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MovieArtwork
          movie={movie}
          variant="poster"
          className="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />

        {/* Quick "+" Watchlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist();
          }}
          aria-pressed={saved}
          aria-label={
            saved ? `Hapus ${movie.title} dari Watchlist` : `Tambah ${movie.title} ke Watchlist`
          }
          title={saved ? 'Tersimpan di Watchlist' : 'Tambah ke Watchlist'}
          className={`absolute top-2.5 right-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            saved
              ? 'border-amber-300/80 bg-amber-400 text-[#090B10] shadow-md'
              : 'border-white/25 bg-[#0B121B]/65 text-white hover:bg-white hover:text-[#0B121B]'
          }`}
        >
          {saved ? <Check className="h-4 w-4 stroke-[2.5]" /> : <Plus className="h-4 w-4" />}
        </button>

        {/* Subtle hover play cue */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity duration-200 group-hover:bg-black/25 group-hover:opacity-100">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#090B10] shadow-lg">
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </span>
        </div>
      </div>

      {/* Clean unboxed title & metadata below poster */}
      <div className="mt-2.5 px-0.5">
        <button
          type="button"
          onClick={onOpenDetail}
          className="block w-full truncate text-left font-display text-sm font-semibold text-white transition-colors hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {movie.title}
        </button>
        <div className="mt-1 flex items-center gap-1.5 text-xs tabular-nums text-white/80">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {movie.rating.toFixed(1)}
          </span>
          <span className="text-white/45" aria-hidden="true">
            ·
          </span>
          <span>{movie.year}</span>
          <span className="text-white/45" aria-hidden="true">
            ·
          </span>
          <span>{movie.runtimeLabel}</span>
        </div>
      </div>
    </article>
  );
}
