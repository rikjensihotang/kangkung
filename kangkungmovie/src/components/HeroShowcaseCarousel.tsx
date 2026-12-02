import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, Play, Plus, Star } from 'lucide-react';
import { Movie } from '../types/movie';
import { MovieArtwork } from './MovieArtwork';

interface HeroShowcaseCarouselProps {
  movies: Movie[];
  isInWatchlist: (movieId: string) => boolean;
  onToggleWatchlist: (movieId: string) => void;
  onOpenDetail: (slug: string) => void;
  onPlayNow: (slug: string) => void;
  onActiveMovieChange?: (movie: Movie) => void;
}

export function HeroShowcaseCarousel({
  movies,
  isInWatchlist,
  onToggleWatchlist,
  onOpenDetail,
  onPlayNow,
  onActiveMovieChange,
}: HeroShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);
  const pointerStartTimeRef = useRef<number>(0);
  const hasDraggedRef = useRef(false);

  const total = movies.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeMovie = movies[safeIndex] ?? movies[0];

  useEffect(() => {
    if (activeMovie && onActiveMovieChange) {
      onActiveMovieChange(activeMovie);
    }
  }, [activeMovie, onActiveMovieChange]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = () => setIsDesktop(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
    pointerStartTimeRef.current = Date.now();
    hasDraggedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null || pointerStartYRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    const dy = e.clientY - pointerStartYRef.current;

    if (!hasDraggedRef.current && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      pointerStartXRef.current = null;
      pointerStartYRef.current = null;
      setIsDragging(false);
      setDragOffset(0);
      return;
    }

    if (Math.abs(dx) > 8) {
      hasDraggedRef.current = true;
    }
    const clamped = Math.max(-220, Math.min(220, dx));
    setDragOffset(clamped);
  };

  const finishDrag = () => {
    if (pointerStartXRef.current === null) return;
    const elapsed = Math.max(1, Date.now() - pointerStartTimeRef.current);
    const velocity = Math.abs(dragOffset) / elapsed;

    if (dragOffset <= -52 || (dragOffset <= -24 && velocity > 0.35)) {
      goNext();
    } else if (dragOffset >= 52 || (dragOffset >= 24 && velocity > 0.35)) {
      goPrev();
    }

    pointerStartXRef.current = null;
    pointerStartYRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  if (!activeMovie) return null;

  const saved = isInWatchlist(activeMovie.id);
  const stepX = isDesktop ? 210 : 122;

  return (
    <section
      aria-label="Film Unggulan"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative mt-5 outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:mt-7"
    >
      {/* Frameless Swipeable 3D Stacked Coverflow Deck (No enclosing box!) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ touchAction: 'pan-y' }}
        className={`relative mx-auto flex h-[325px] w-full max-w-[1060px] select-none items-center justify-center sm:h-[395px] lg:h-[430px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Soft Luminous Aura directly behind the active poster (no box boundaries) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[90px] transition-colors duration-500 sm:h-[360px] sm:w-[420px]"
          style={{ backgroundColor: activeMovie.accentHex }}
        />

        {/* Left Liquid Glass Navigation Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Film unggulan sebelumnya"
          className="liquid-glass-button absolute left-0 z-40 hidden h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-2 sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Right Liquid Glass Navigation Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Film unggulan berikutnya"
          className="liquid-glass-button absolute right-0 z-40 hidden h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-2 sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Stacked 3D Coverflow Poster Cards */}
        {movies.map((movie, index) => {
          let diff = index - safeIndex;
          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;

          const absDiff = Math.abs(diff);
          const isCenter = diff === 0;
          const isVisible = absDiff <= 2;

          const baseX =
            diff === 0
              ? 0
              : absDiff === 1
                ? diff * stepX
                : diff > 0
                  ? stepX * 1.72
                  : -stepX * 1.72;

          const liveShift = isDragging ? dragOffset * (isCenter ? 0.65 : 0.42) : 0;
          const baseRotate = diff === 0 ? 0 : diff * (isDesktop ? 5 : 6.5);
          const liveRotate = isDragging ? dragOffset * 0.025 : 0;
          const scale = isCenter ? 1 : absDiff === 1 ? 0.84 : absDiff === 2 ? 0.7 : 0.58;
          const opacity = isCenter ? 1 : absDiff === 1 ? 0.82 : absDiff === 2 ? 0.42 : 0;
          const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : absDiff === 2 ? 10 : 0;
          const yOffset = isCenter ? 0 : absDiff === 1 ? 12 : 24;

          return (
            <motion.div
              key={movie.id}
              initial={false}
              animate={{
                x: baseX + liveShift,
                y: yOffset,
                scale,
                rotate: baseRotate + liveRotate,
                opacity,
              }}
              transition={
                isDragging
                  ? { type: 'tween', duration: 0.05 }
                  : { type: 'spring', stiffness: 270, damping: 28, mass: 0.9 }
              }
              style={{
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              onClick={() => {
                if (hasDraggedRef.current) return;
                if (isCenter) {
                  onOpenDetail(movie.slug);
                } else {
                  goToIndex(index);
                }
              }}
              className="absolute"
            >
              <div
                className={`group relative aspect-[2/3] w-[206px] overflow-hidden rounded-[24px] border transition-shadow duration-300 sm:w-[248px] lg:w-[272px] ${
                  isCenter
                    ? 'border-white/45 shadow-[0_30px_75px_rgba(6,18,30,0.58),0_0_0_1px_rgba(255,255,255,0.22)]'
                    : 'border-white/20 shadow-[0_16px_38px_rgba(6,18,30,0.38)] hover:border-white/35'
                }`}
              >
                <MovieArtwork
                  movie={movie}
                  variant="poster"
                  className={`transition-[filter,transform] duration-300 ${
                    isCenter
                      ? 'brightness-100 group-hover:scale-[1.03]'
                      : 'brightness-[0.75] hover:brightness-90'
                  }`}
                />

                {/* Specular glass rim highlight on active poster */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/35"
                  />
                )}

                {/* Quick hover Play cue on active poster */}
                {isCenter && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#08121B] shadow-2xl">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Frameless Synced Active Movie Info & Pagination Dots (matching reference design) */}
      <div className="relative z-20 mx-auto mt-4 flex max-w-xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMovie.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <p className="text-xs font-medium tabular-nums tracking-[0.14em] text-white/70">
              {activeMovie.year}
            </p>

            <button
              type="button"
              onClick={() => onOpenDetail(activeMovie.slug)}
              className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-white text-balance drop-shadow-[0_2px_12px_rgba(6,18,30,0.35)] transition-colors hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-3xl"
            >
              {activeMovie.title}
            </button>

            {/* Clean unboxed metadata row */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-white/85 tabular-nums sm:text-sm">
              <span>{activeMovie.genres.slice(0, 2).join(' · ')}</span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span>{activeMovie.runtimeLabel}</span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>{activeMovie.rating.toFixed(1)}</span>
              </span>
            </div>

            {/* Action buttons: Play + Watchlist */}
            <div className="mt-4 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onPlayNow(activeMovie.slug)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-6 py-2 text-xs font-bold text-[#08131D] shadow-[0_12px_30px_rgba(6,20,34,0.34)] transition-transform duration-150 hover:scale-[1.03] hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 sm:text-sm"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Play</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWatchlist(activeMovie.id)}
                aria-pressed={saved}
                aria-label={
                  saved
                    ? `Hapus ${activeMovie.title} dari Watchlist`
                    : `Tambah ${activeMovie.title} ke Watchlist`
                }
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 sm:text-sm ${
                  saved
                    ? 'border border-amber-300/80 bg-amber-400 text-[#08131D] shadow-md'
                    : 'liquid-glass-button text-white hover:brightness-110'
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    <span>Tersimpan</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Watchlist</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination Indicator Dots */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Pilih film unggulan"
        >
          {movies.map((movie, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={movie.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Tampilkan ${movie.title}`}
                onClick={() => goToIndex(idx)}
                className="flex h-6 items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'w-5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.75)]'
                      : 'w-1.5 bg-white/35 hover:bg-white/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
