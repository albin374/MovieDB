import Link from "next/link";
import { getAllGenres, getMoviesByGenre } from "@/lib/movies";

export const metadata = {
  title: "Browse by Genre - MovieDB",
  description: "Explore movies by genre.",
};

export default function GenresPage() {
  const genres = getAllGenres();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white pt-20 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
            Browse by Genre
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Explore movies by genre
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
          {genres.map((genre) => {
            const movies = getMoviesByGenre(genre);
            return (
              <Link
                key={genre}
                href={`/genres/${genre.toLowerCase().replace(/\s+/g, "-")}`}
                className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-red-600/50 dark:hover:border-red-600/50 transition-all duration-300 hover:bg-red-600/10 dark:hover:bg-red-600/10 hover:scale-105 transform shadow-md"
              >
                <div className="font-bold text-base sm:text-lg text-gray-900 dark:text-white mb-2">
                  {genre}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  {movies.length} movie{movies.length !== 1 ? "s" : ""}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

