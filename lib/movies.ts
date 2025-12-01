import { Movie, MovieFilters } from "@/types/movie";
import moviesData from "@/data/movies.json";

export function getAllMovies(): Movie[] {
  return moviesData as Movie[];
}

export function getMovieByRank(rank: number): Movie | undefined {
  return moviesData.find((movie) => movie.rank === rank) as Movie | undefined;
}

export function getMovieBySlug(slug: string): Movie | undefined {
  const rank = parseInt(slug.split("-")[0]);
  return getMovieByRank(rank);
}

export function getMovieSlug(movie: Movie): string {
  const nameSlug = movie.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${movie.rank}-${nameSlug}`;
}

export function filterMovies(movies: Movie[], filters: MovieFilters): Movie[] {
  let filtered = [...movies];

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (movie) =>
        movie.name.toLowerCase().includes(searchLower) ||
        movie.directors.toLowerCase().includes(searchLower) ||
        movie.casts.toLowerCase().includes(searchLower) ||
        movie.tagline.toLowerCase().includes(searchLower)
    );
  }

  // Genre filter
  if (filters.genre) {
    filtered = filtered.filter((movie) =>
      movie.genre.toLowerCase().includes(filters.genre!.toLowerCase())
    );
  }

  // Year filter
  if (filters.year) {
    filtered = filtered.filter((movie) => movie.year === parseInt(filters.year!));
  }

  // Rating filter
  if (filters.rating) {
    const minRating = parseFloat(filters.rating);
    filtered = filtered.filter((movie) => movie.rating >= minRating);
  }

  // Sort
  if (filters.sortBy) {
    filtered.sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;

      switch (filters.sortBy) {
        case "rating":
          aVal = a.rating;
          bVal = b.rating;
          break;
        case "year":
          aVal = a.year;
          bVal = b.year;
          break;
        case "rank":
          aVal = a.rank;
          bVal = b.rank;
          break;
        case "name":
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        default:
          return 0;
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return filters.sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      } else {
        const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
        return filters.sortOrder === "asc" ? comparison : -comparison;
      }
    });
  }

  return filtered;
}

export function getAllGenres(): string[] {
  const genres = new Set<string>();
  moviesData.forEach((movie) => {
    const movieGenres = movie.genre.split(",").map((g) => g.trim());
    movieGenres.forEach((g) => genres.add(g));
  });
  return Array.from(genres).sort();
}

export function getMoviesByGenre(genre: string): Movie[] {
  return moviesData.filter((movie) =>
    movie.genre.toLowerCase().includes(genre.toLowerCase())
  ) as Movie[];
}

export function getTopRatedMovies(limit: number = 10): Movie[] {
  return [...moviesData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit) as Movie[];
}

export function getMoviesByYear(year: number): Movie[] {
  return moviesData.filter((movie) => movie.year === year) as Movie[];
}

export function getYears(): number[] {
  const years = new Set<number>();
  moviesData.forEach((movie) => years.add(movie.year));
  return Array.from(years).sort((a, b) => b - a);
}




