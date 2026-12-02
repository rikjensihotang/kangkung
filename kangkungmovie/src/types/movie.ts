export type GenreCategory =
  | 'All'
  | 'Sci-Fi'
  | 'Drama'
  | 'Action'
  | 'Thriller'
  | 'Animation'
  | 'Crime';

export type SortOption = 'trending' | 'rating' | 'year' | 'adult';

export type EditorialArtKey =
  | 'spider-verse'
  | 'parasite'
  | 'mad-max'
  | 'everything'
  | 'arrival'
  | 'dunkirk';

export interface Movie {
  id: string;
  slug: string;
  title: string;
  year: number;
  runtimeMinutes: number;
  runtimeLabel: string;
  rating: number;
  genres: string[];
  primaryCategory: Exclude<GenreCategory, 'All'>;
  shortSynopsis: string;
  language: string;
  country: string;
  releaseDate: string;
  status: string;
  director: string;
  vkEmbedUrl: string;
  posterImage?: string;
  backdropImage?: string;
  imageFocus?: string;
  editorialArt?: EditorialArtKey;
  accentHex: string;
  trendingRank: number;
  isAdultRated?: boolean;
  featured?: {
    order: number;
    headline: string;
    subtitle: string;
    ctaLabel: string;
  };
}
