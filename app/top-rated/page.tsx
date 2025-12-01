import { getTopRatedMovies } from "@/lib/movies";
import MovieCard from "@/components/MovieCard";

export const metadata = {
  title: "Top Rated Movies - MovieDB",
  description: "Browse the highest rated movies in our collection.",
};

export default function TopRatedPage() {
  const topMovies = getTopRatedMovies(50);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white pt-20 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
            Top Rated Movies
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            The highest rated movies in our collection
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {topMovies.map((movie) => (
            <MovieCard key={movie.rank} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

