import { notFound } from "next/navigation";
import { getAllGenres, getMoviesByGenre, filterMovies } from "@/lib/movies";
import MovieCard from "@/components/MovieCard";
import { MovieFilters } from "@/types/movie";

interface GenrePageProps {
  params: {
    genre: string;
  };
  searchParams: { [key: string]: string | string[] | undefined };
}

export function generateStaticParams() {
  const genres = getAllGenres();
  return genres.map((genre) => ({
    genre: genre.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export function generateMetadata({ params }: GenrePageProps) {
  const genreName = params.genre
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const genres = getAllGenres();
  const isValidGenre = genres.some(
    (g) => g.toLowerCase().replace(/\s+/g, "-") === params.genre
  );

  if (!isValidGenre) {
    return {
      title: "Genre Not Found",
    };
  }

  return {
    title: `Best ${genreName} Movies - MovieDB`,
    description: `Discover the best ${genreName} movies in our collection.`,
  };
}

export default function GenrePage({ params, searchParams }: GenrePageProps) {
  const genres = getAllGenres();
  const genreName = genres.find(
    (g) => g.toLowerCase().replace(/\s+/g, "-") === params.genre
  );

  if (!genreName) {
    notFound();
  }

  let movies = getMoviesByGenre(genreName);

  // Apply additional filters if present
  const filters: MovieFilters = {
    search: typeof searchParams.search === "string" ? searchParams.search : undefined,
    year: typeof searchParams.year === "string" ? searchParams.year : undefined,
    rating: typeof searchParams.rating === "string" ? searchParams.rating : undefined,
    sortBy:
      typeof searchParams.sortBy === "string"
        ? (searchParams.sortBy as "rating" | "year" | "rank" | "name")
        : "rating",
    sortOrder:
      typeof searchParams.sortOrder === "string"
        ? (searchParams.sortOrder as "asc" | "desc")
        : "desc",
  };

  movies = filterMovies(movies, filters);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white pt-20 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
            Best {genreName} Movies
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            {movies.length} {genreName.toLowerCase()} movie
            {movies.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.rank} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

