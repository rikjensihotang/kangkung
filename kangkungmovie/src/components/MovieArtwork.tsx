import { useState } from 'react';
import { EditorialArtKey, Movie } from '../types/movie';

interface MovieArtworkProps {
  movie: Movie;
  variant: 'poster' | 'backdrop' | 'banner';
  className?: string;
}

function EditorialCinemaArt({
  artKey,
  title,
  director,
  year,
  variant,
}: {
  artKey: EditorialArtKey;
  title: string;
  director: string;
  year: number;
  variant: 'poster' | 'backdrop' | 'banner';
}) {
  const showTitleOverlay = variant === 'poster';

  switch (artKey) {
    case 'spider-verse':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#120A1E]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="sv-bg" cx="50%" cy="38%" r="68%">
                <stop offset="0%" stopColor="#E63956" stopOpacity="0.95" />
                <stop offset="46%" stopColor="#5D1E7A" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#0C0816" />
              </radialGradient>
              <linearGradient id="sv-beam" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF4769" />
                <stop offset="100%" stopColor="#26C6DA" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#sv-bg)" />
            {/* Dimensional portal rings */}
            <circle cx="200" cy="230" r="165" fill="none" stroke="#FF4769" strokeWidth="2.5" strokeDasharray="10 6" opacity="0.55" />
            <circle cx="200" cy="230" r="126" fill="none" stroke="#38BDF8" strokeWidth="2" opacity="0.65" />
            <circle cx="200" cy="230" r="88" fill="#0B0714" stroke="#F8FAFC" strokeWidth="1.5" opacity="0.9" />
            {/* Radial web fracture lines */}
            <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2">
              <line x1="200" y1="230" x2="20" y2="30" />
              <line x1="200" y1="230" x2="380" y2="40" />
              <line x1="200" y1="230" x2="395" y2="255" />
              <line x1="200" y1="230" x2="15" y2="290" />
              <line x1="200" y1="230" x2="110" y2="560" />
              <line x1="200" y1="230" x2="320" y2="575" />
            </g>
            {/* Geometric skyline inverted at bottom */}
            <g fill="#0A0712" opacity="0.92">
              <rect x="0" y="455" width="48" height="145" />
              <rect x="52" y="410" width="44" height="190" />
              <rect x="102" y="470" width="54" height="130" />
              <rect x="164" y="430" width="70" height="170" />
              <rect x="242" y="395" width="52" height="205" />
              <rect x="302" y="445" width="46" height="155" />
              <rect x="352" y="418" width="48" height="182" />
            </g>
            {/* Accent diagonal halftone bar */}
            <polygon points="0,330 400,265 400,285 0,350" fill="url(#sv-beam)" opacity="0.7" />
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );

    case 'parasite':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#101815]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pa-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#264036" />
                <stop offset="52%" stopColor="#172822" />
                <stop offset="52.5%" stopColor="#0A100D" />
                <stop offset="100%" stopColor="#070B09" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#pa-sky)" />
            {/* Modernist glass house upper floor */}
            <rect x="44" y="96" width="312" height="186" fill="#D5E3D8" fillOpacity="0.1" stroke="#A7C4B5" strokeOpacity="0.4" strokeWidth="2" />
            <rect x="64" y="116" width="128" height="146" fill="#E8D7A7" fillOpacity="0.18" />
            <rect x="208" y="116" width="128" height="146" fill="#639C7B" fillOpacity="0.14" />
            {/* Stark horizontal architectural slab */}
            <rect x="0" y="294" width="400" height="22" fill="#0B110E" />
            <line x1="0" y1="294" x2="400" y2="294" stroke="#8EB89E" strokeOpacity="0.55" strokeWidth="1.5" />
            {/* Iconic censor black bar motif */}
            <rect x="112" y="176" width="176" height="28" fill="#050807" />
            {/* Basement stairs descent */}
            <g fill="#1D2F27" opacity="0.7">
              <rect x="140" y="330" width="120" height="14" />
              <rect x="150" y="352" width="100" height="13" />
              <rect x="160" y="373" width="80" height="12" />
              <rect x="168" y="393" width="64" height="11" />
              <rect x="176" y="412" width="48" height="10" />
            </g>
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );

    case 'mad-max':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#1D0D07]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mm-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9A2D12" />
                <stop offset="48%" stopColor="#EB6E23" />
                <stop offset="72%" stopColor="#F5A631" />
                <stop offset="100%" stopColor="#1B0C07" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#mm-sky)" />
            {/* Scorching desert sun */}
            <circle cx="200" cy="215" r="96" fill="#FFE29A" opacity="0.88" />
            <circle cx="200" cy="215" r="128" fill="none" stroke="#FFE29A" strokeWidth="2" strokeOpacity="0.35" />
            {/* Dust storm horizon silhouettes */}
            <path d="M0 365 L95 322 L170 350 L255 312 L345 344 L400 326 L400 600 L0 600 Z" fill="#3B160B" />
            <path d="M0 412 L120 385 L210 405 L310 375 L400 398 L400 600 L0 600 Z" fill="#170804" />
            {/* Highway vanishing track */}
            <polygon points="186,385 214,385 288,600 112,600" fill="#2A1109" />
            <line x1="200" y1="392" x2="200" y2="590" stroke="#F5A631" strokeWidth="3" strokeDasharray="16 14" opacity="0.6" />
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );

    case 'everything':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#12101A]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="ee-glow" cx="50%" cy="42%" r="58%">
                <stop offset="0%" stopColor="#F5B841" stopOpacity="0.9" />
                <stop offset="42%" stopColor="#D94E4E" stopOpacity="0.65" />
                <stop offset="76%" stopColor="#262042" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0C0A14" />
              </radialGradient>
            </defs>
            <rect width="400" height="600" fill="url(#ee-glow)" />
            {/* Concentric multiverse bagel rings */}
            <circle cx="200" cy="240" r="142" fill="none" stroke="#F8E2A6" strokeWidth="1.5" opacity="0.45" />
            <circle cx="200" cy="240" r="112" fill="none" stroke="#F5B841" strokeWidth="8" opacity="0.3" />
            <circle cx="200" cy="240" r="78" fill="#090710" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.92" />
            <circle cx="200" cy="240" r="32" fill="#F8FAFC" opacity="0.95" />
            <circle cx="208" cy="236" r="14" fill="#090710" />
            {/* Orbiting multiverse shards */}
            <rect x="64" y="110" width="22" height="22" transform="rotate(24 75 121)" fill="#38BDF8" opacity="0.7" />
            <rect x="314" y="138" width="18" height="18" transform="rotate(-18 323 147)" fill="#F5B841" opacity="0.8" />
            <circle cx="96" cy="356" r="10" fill="#FB7185" opacity="0.75" />
            <circle cx="312" cy="336" r="14" fill="#A78BFA" opacity="0.65" />
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );

    case 'arrival':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#172027]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ar-mist" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#697D8C" />
                <stop offset="56%" stopColor="#95A7B4" />
                <stop offset="82%" stopColor="#32414B" />
                <stop offset="100%" stopColor="#121A20" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#ar-mist)" />
            {/* Atmospheric cloud bands */}
            <ellipse cx="200" cy="330" rx="260" ry="44" fill="#DCE6EE" opacity="0.22" />
            <ellipse cx="180" cy="375" rx="240" ry="34" fill="#1C2730" opacity="0.45" />
            {/* Hovering obsidian shell monolith */}
            <ellipse cx="200" cy="235" rx="58" ry="136" fill="#0B1014" />
            {/* Subtle heptapod ink ring */}
            <circle
              cx="200"
              cy="235"
              r="98"
              fill="none"
              stroke="#0B1014"
              strokeWidth="4.5"
              strokeDasharray="32 10 8 14 55 12"
              opacity="0.48"
            />
            {/* Valley ground silhouette */}
            <path d="M0 445 Q120 412 215 438 T400 424 L400 600 L0 600 Z" fill="#10181D" />
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );

    case 'dunkirk':
    default:
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#0E1A24]">
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dk-sea" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4F6B80" />
                <stop offset="44%" stopColor="#7E97A8" />
                <stop offset="46%" stopColor="#1E3445" />
                <stop offset="100%" stopColor="#09131B" />
              </linearGradient>
            </defs>
            <rect width="400" height="600" fill="url(#dk-sea)" />
            {/* Distant smoke plume & sunlit break */}
            <ellipse cx="290" cy="220" rx="95" ry="62" fill="#D98A4E" opacity="0.28" />
            <path d="M265 268 Q282 180 345 110 L400 110 L400 268 Z" fill="#18232B" opacity="0.45" />
            {/* Sea horizon & rhythmic tide lines */}
            <line x1="0" y1="274" x2="400" y2="274" stroke="#C5D5E0" strokeOpacity="0.45" strokeWidth="1.5" />
            <g stroke="#8BB0C9" strokeOpacity="0.22" strokeWidth="1.5">
              <line x1="30" y1="312" x2="210" y2="312" />
              <line x1="150" y1="348" x2="365" y2="348" />
              <line x1="65" y1="386" x2="290" y2="386" />
              <line x1="115" y1="425" x2="340" y2="425" />
            </g>
            {/* Mole pier silhouette */}
            <polygon points="0,330 235,278 235,288 0,362" fill="#0B131A" />
            {/* Aircraft triad silhouettes in sky */}
            <g fill="#121E28" opacity="0.72">
              <path d="M108 140 L122 145 L108 149 L112 145 Z" />
              <path d="M142 122 L156 127 L142 131 L146 127 Z" />
              <path d="M84 162 L96 166 L84 170 L88 166 Z" />
            </g>
          </svg>
          {showTitleOverlay && (
            <PosterTypography title={title} director={director} year={year} align="bottom" />
          )}
        </div>
      );
  }
}

function PosterTypography({
  title,
  director,
  year,
  align,
}: {
  title: string;
  director: string;
  year: number;
  align: 'bottom';
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 ${
        align === 'bottom' ? 'bottom-0 pt-16' : 'top-0'
      } bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3.5 pb-4`}
    >
      <p className="text-[10px] font-medium tracking-[0.14em] text-white/70 uppercase truncate">
        {director.split(',')[0]}
      </p>
      <p className="mt-1 font-display text-base font-bold leading-tight tracking-tight text-white uppercase drop-shadow-sm line-clamp-2">
        {title}
      </p>
      <p className="mt-1 text-[10px] tabular-nums tracking-[0.16em] text-white/55">{year}</p>
    </div>
  );
}

export function MovieArtwork({ movie, variant, className = '' }: MovieArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const imageSrc =
    variant === 'poster' ? movie.posterImage : movie.backdropImage ?? movie.posterImage;

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#0E131B] ${className}`}>
        <img
          src={imageSrc}
          alt={movie.title}
          referrerPolicy="no-referrer"
          loading={variant === 'banner' || variant === 'backdrop' ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${movie.imageFocus ?? 'object-center'}`}
        />
        {variant === 'poster' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        )}
      </div>
    );
  }

  if (movie.editorialArt) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <EditorialCinemaArt
          artKey={movie.editorialArt}
          title={movie.title}
          director={movie.director}
          year={movie.year}
          variant={variant}
        />
      </div>
    );
  }

  // Fallback styled container per Zero-Broken-Image Policy
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-end overflow-hidden p-4 ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, ${movie.accentHex}55, #0B1018 75%)`,
      }}
    >
      <p className="font-display text-base font-bold uppercase tracking-tight text-white">
        {movie.title}
      </p>
      <p className="mt-0.5 text-xs tabular-nums text-white/65">{movie.year}</p>
    </div>
  );
}
