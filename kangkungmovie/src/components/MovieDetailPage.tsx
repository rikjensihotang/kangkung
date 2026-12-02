import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Home,
  MonitorPlay,
  Play,
  Plus,
  RotateCcw,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { MOVIES } from '../data/movies';
import { Movie } from '../types/movie';
import { SubtitlePreference } from '../types/navigation';
import { useWatchlist } from '../context/WatchlistContext';
import { MovieArtwork } from './MovieArtwork';

interface MovieDetailPageProps {
  movie: Movie;
  initialAutoPlay?: boolean;
  subtitlePreference?: SubtitlePreference;
  onBackToCatalog: () => void;
  onGoHome: () => void;
  onSelectMovie: (slug: string) => void;
}

export function MovieDetailPage({
  movie,
  initialAutoPlay = false,
  subtitlePreference = 'id',
  onBackToCatalog,
  onGoHome,
  onSelectMovie,
}: MovieDetailPageProps) {
  const { isInWatchlist, toggleWatchlist, showToast } = useWatchlist();
  const [isPlayerOpen, setIsPlayerOpen] = useState(initialAutoPlay);
  const [playerMode, setPlayerMode] = useState<'vk' | 'preview'>('vk');
  const [iframeKey, setIframeKey] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const playerSectionRef = useRef<HTMLDivElement | null>(null);

  const saved = isInWatchlist(movie.id);

  // Sync player open state when navigating to a different movie
  useEffect(() => {
    setIsPlayerOpen(initialAutoPlay);
    setPlayerMode('vk');
    setIframeKey((k) => k + 1);
  }, [movie.id, initialAutoPlay]);

  // Close player with Escape key
  useEffect(() => {
    if (!isPlayerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPlayerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPlayerOpen]);

  const relatedMovies = useMemo(() => {
    return MOVIES.filter((m) => m.id !== movie.id)
      .sort((a, b) => {
        const aShared = a.genres.filter((g) => movie.genres.includes(g)).length;
        const bShared = b.genres.filter((g) => movie.genres.includes(g)).length;
        if (bShared !== aShared) return bShared - aShared;
        return b.rating - a.rating;
      })
      .slice(0, 6);
  }, [movie]);

  const handleOpenPlayer = () => {
    setIsPlayerOpen(true);
    window.setTimeout(() => {
      playerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedLink(true);
      showToast(`Tautan ${movie.title} disalin`);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      showToast('Salin tautan dari bilah alamat browser');
    }
  };

  const subtitleLabel =
    subtitlePreference === 'id'
      ? 'Sub ID'
      : subtitlePreference === 'en'
        ? 'Sub EN'
        : 'Tanpa Subtitle';

  const detailRows = [
    { label: 'Runtime', value: movie.runtimeLabel, tabular: true },
    { label: 'Language', value: `${movie.language} (${subtitleLabel})`, tabular: false },
    { label: 'Country', value: movie.country, tabular: false },
    { label: 'Release Date', value: movie.releaseDate, tabular: true },
    { label: 'Status', value: movie.status, tabular: false },
    { label: 'Director', value: movie.director, tabular: false },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080A0F] text-white">
      {/* Full-bleed dark cinematic backdrop */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[82vh] overflow-hidden">
        <MovieArtwork
          movie={movie}
          variant="backdrop"
          className="scale-[1.03] opacity-55"
        />
        {/* Multi-stop vertical and horizontal readability scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/72 to-[#080A0F]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/95 via-[#080A0F]/60 to-transparent" />
        <div className="cinema-grain absolute inset-0 opacity-35" />
      </div>

      {/* Content wrapper with bottom padding clearance for floating pill nav */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 pb-32 pt-5 sm:px-8 sm:pt-7">
        {/* Top Bar: "← Katalog" on left, "Home" on right */}
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors duration-150 hover:border-white/30 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Katalog</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors duration-150 hover:border-white/30 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </button>
        </header>

        {/* Cinematic Hero Typography & Actions */}
        <section className="mt-16 sm:mt-24">
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white text-balance sm:text-6xl md:text-[64px]">
            {movie.title}
          </h1>

          {/* Dot-separated genre row (unboxed, zero pills) */}
          <p className="mt-3.5 text-sm font-medium tracking-wide text-slate-300 sm:text-base">
            {movie.genres.join(' • ')}
          </p>

          {/* Primary Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {/* Solid white capsule Play CTA */}
            <button
              type="button"
              onClick={isPlayerOpen ? () => setIsPlayerOpen(false) : handleOpenPlayer}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#080A0F] shadow-[0_10px_30px_rgba(255,255,255,0.18)] transition-transform duration-150 hover:scale-[1.02] hover:bg-slate-100 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              {isPlayerOpen ? (
                <>
                  <X className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  <span>Tutup Player</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>

            {/* "+" Add to Watchlist circular icon button */}
            <button
              type="button"
              onClick={() => toggleWatchlist(movie.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Hapus dari Watchlist' : 'Tambah ke Watchlist'}
              title={saved ? 'Tersimpan di Watchlist' : 'Tambah ke Watchlist'}
              className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                saved
                  ? 'border-amber-400/80 bg-amber-400 text-[#080A0F] shadow-[0_0_24px_rgba(251,191,36,0.3)]'
                  : 'border-white/20 bg-white/10 text-white hover:border-white/40 hover:bg-white/20'
              }`}
            >
              {saved ? (
                <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <Plus className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {/* Share / Copy Link circular icon button */}
            <button
              type="button"
              onClick={handleShare}
              aria-label="Salin tautan film"
              title="Salin tautan film"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors duration-150 hover:border-white/40 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {copiedLink ? (
                <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Short Metadata Row below action buttons: Year · Runtime · Yellow Star Rating */}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-medium tabular-nums text-slate-200 sm:text-[15px]">
            <span>{movie.year}</span>
            <span className="text-white/35" aria-hidden="true">
              ·
            </span>
            <span>{movie.runtimeLabel}</span>
            <span className="text-white/35" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{movie.rating.toFixed(1)}</span>
            </span>
            {saved && (
              <>
                <span className="text-white/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-medium text-amber-300">Tersimpan di Watchlist</span>
              </>
            )}
          </div>

          {/* Short Synopsis */}
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-slate-300 sm:text-base">
            {movie.shortSynopsis}
          </p>
        </section>

        {/* Responsive 16:9 vk.ru Video Player Box */}
        {isPlayerOpen && (
          <section
            ref={playerSectionRef}
            aria-label={`Pemutar video ${movie.title}`}
            className="mt-9 overflow-hidden rounded-2xl border border-white/15 bg-[#05070B]/95 shadow-[0_28px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {/* Player control bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <MonitorPlay className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <p className="truncate font-display text-sm font-semibold text-white">
                  {movie.title}
                </p>
                <span className="hidden text-xs text-slate-400 sm:inline">· vk.ru Player</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Source mode switcher */}
                <div
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs"
                  role="group"
                  aria-label="Mode pemutar"
                >
                  <button
                    type="button"
                    onClick={() => setPlayerMode('vk')}
                    className={`rounded-full px-3 py-1 font-medium transition-colors whitespace-nowrap ${
                      playerMode === 'vk'
                        ? 'bg-white text-[#080A0F]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Embed vk.ru
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlayerMode('preview')}
                    className={`rounded-full px-3 py-1 font-medium transition-colors whitespace-nowrap ${
                      playerMode === 'preview'
                        ? 'bg-white text-[#080A0F]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Preview Mode
                  </button>
                </div>

                {playerMode === 'vk' && (
                  <button
                    type="button"
                    onClick={() => setIframeKey((k) => k + 1)}
                    aria-label="Muat ulang player"
                    title="Muat ulang embed"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsPlayerOpen(false)}
                  aria-label="Tutup pemutar video"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Tutup</span>
                </button>
              </div>
            </div>

            {/* 16:9 Responsive Frame */}
            <div className="relative aspect-video w-full bg-black">
              {playerMode === 'vk' ? (
                <iframe
                  key={`${movie.id}-${iframeKey}`}
                  src={movie.vkEmbedUrl}
                  title={`Pemutar vk.ru - ${movie.title}`}
                  className="h-full w-full border-0"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
                  <MovieArtwork movie={movie} variant="backdrop" className="opacity-55" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />

                  <div className="relative z-10 flex items-center justify-between p-5 text-xs text-slate-300">
                    <span className="font-medium text-white">Simulasi Pratinjau Pemutar 16:9</span>
                    <span className="tabular-nums">{movie.runtimeLabel}</span>
                  </div>

                  <div className="relative z-10 mx-auto max-w-md px-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#080A0F] shadow-xl">
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      {movie.title} ({movie.year})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Ganti <code className="text-amber-300">vkEmbedUrl</code> pada data film dengan
                      tautan video <span className="text-white">vk.ru/video_ext.php</span> asli
                      Anda untuk pemutaran langsung.
                    </p>
                  </div>

                  <div className="relative z-10 px-5 pb-4">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-1/3 rounded-full bg-amber-400" />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-slate-300">
                      <span>00:42:18</span>
                      <span>{movie.runtimeLabel}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Subtle embed info bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs text-slate-400 sm:px-5">
              <span className="truncate">
                Source: <span className="text-slate-300">{movie.vkEmbedUrl}</span>
              </span>
              <a
                href={movie.vkEmbedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-slate-200 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Buka Embed</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </section>
        )}

        {/* Structured Translucent Dark Detail Information Panel */}
        <section aria-label="Informasi Detail Film" className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-xl">
            <dl className="divide-y divide-white/10">
              {detailRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6 sm:px-6"
                >
                  <dt className="text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-sm font-medium text-white sm:text-[15px] ${
                      row.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related Films Row */}
        <section aria-label="Film Lainnya" className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              Film Lainnya di Katalog
            </h2>
            <button
              type="button"
              onClick={onBackToCatalog}
              className="text-xs font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap"
            >
              Lihat semua
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {relatedMovies.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMovie(item.slug)}
                className="group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#10141D] transition-transform duration-200 group-hover:-translate-y-1">
                  <MovieArtwork
                    movie={item}
                    variant="poster"
                    className="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-2 truncate font-display text-xs font-semibold text-white group-hover:text-amber-300 sm:text-sm">
                  {item.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] tabular-nums text-slate-400">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span>{item.rating.toFixed(1)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.year}</span>
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
