import { Suspense } from "react";
import { getAllMovies, filterMovies } from "@/lib/movies";
import MovieCard from "@/components/MovieCard";
import MovieFilters from "@/components/MovieFilters";
import { MovieFilters as MovieFiltersType } from "@/types/movie";

interface MoviesPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

function MoviesContent({ searchParams }: MoviesPageProps) {
  const allMovies = getAllMovies();
  const filters: MovieFiltersType = {
    search: typeof searchParams.search === "string" ? searchParams.search : undefined,
    genre: typeof searchParams.genre === "string" ? searchParams.genre : undefined,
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

  const filteredMovies = filterMovies(allMovies, filters);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white pt-20 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            All Movies
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {filteredMovies.length} movie{filteredMovies.length !== 1 ? "s" : ""}{" "}
            found
          </p>
        </div>

        <MovieFilters />

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.rank} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No movies found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MoviesPage(props: MoviesPageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MoviesContent {...props} />
    </Suspense>
  );
}

export const metadata = {
  title: "All Movies - MovieDB",
  description: "Browse all movies in our collection with advanced filters and sorting.",
};

