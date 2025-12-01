import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieBySlug, getAllMovies } from "@/lib/movies";
import { Metadata } from "next";
import MovieImage from "@/components/MovieImage";

interface MoviePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const movies = getAllMovies();
  return movies.map((movie) => ({
    slug:
      movie.rank.toString() +
      "-" +
      movie.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  }));
}

export async function generateMetadata({
  params,
}: MoviePageProps): Promise<Metadata> {
  const movie = getMovieBySlug(params.slug);
  if (!movie) {
    return {
      title: "Movie Not Found",
    };
  }

  return {
    title: `${movie.name} (${movie.year}) - MovieDB`,
    description: movie.tagline || `Watch ${movie.name}, rated ${movie.rating}/10. ${movie.genre}.`,
    openGraph: {
      title: `${movie.name} (${movie.year})`,
      description: movie.tagline || `Rated ${movie.rating}/10`,
      images: [movie.link || movie.link2 || ""],
    },
  };
}

export default function MoviePage({ params }: MoviePageProps) {
  const movie = getMovieBySlug(params.slug);

  if (!movie) {
    notFound();
  }

  const genres = movie.genre.split(",").map((g) => g.trim());
  const casts = movie.casts.split(",").map((c) => c.trim());
  const directors = movie.directors.split(",").map((d) => d.trim());
  const writers = movie.writers.split(",").map((w) => w.trim());

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white pt-20 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/movies"
          className="inline-flex items-center gap-2 text-red-600 hover:text-red-500 transition-colors duration-300 mb-6 sm:mb-8 font-medium text-sm sm:text-base"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Movies
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Poster */}
          <div className="lg:col-span-1">
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800">
              <MovieImage
                title={movie.name}
                year={movie.year}
                alt={movie.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <span className="bg-red-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-bold border border-red-500/50">
                  #{movie.rank}
                </span>
                <span className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm border border-gray-300 dark:border-gray-700">
                  {movie.certificate}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                {movie.name}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-4 sm:mb-6">
                {movie.year} • {movie.run_time}
              </p>

              {movie.tagline && (
                <p className="text-sm sm:text-base md:text-lg italic text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl">
                  &quot;{movie.tagline}&quot;
                </p>
              )}
            </div>

            {/* Rating */}
            <div className="mb-6 sm:mb-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                  {movie.rating}
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl">/10</div>
              </div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(movie.rating / 2)
                        ? "text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Genres */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Genres
              </h3>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <Link
                    key={genre}
                    href={`/genres/${genre.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-red-600/20 border border-red-600/50 text-red-600 dark:text-red-400 rounded-lg text-xs sm:text-sm font-medium hover:bg-red-600/30 hover:border-red-500 hover:text-red-700 dark:hover:text-red-300 transition-all duration-300"
                  >
                    {genre}
                  </Link>
                ))}
              </div>
            </div>

            {/* Cast & Crew */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {directors.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Directors
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    {directors.join(", ")}
                  </p>
                </div>
              )}
              {writers.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Writers
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    {writers.join(", ")}
                  </p>
                </div>
              )}
              {casts.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Cast
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    {casts.slice(0, 5).join(", ")}
                    {casts.length > 5 && ` +${casts.length - 5} more`}
                  </p>
                </div>
              )}
            </div>

            {/* Financial Info */}
            {(movie.budget || movie.box_office) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8 p-4 sm:p-6 bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-red-900/30 rounded-lg">
                {movie.budget && (
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Budget
                    </h3>
                    <p className="text-base sm:text-lg text-gray-900 dark:text-white font-medium">
                      {movie.budget}
                    </p>
                  </div>
                )}
                {movie.box_office && (
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Box Office
                    </h3>
                    <p className="text-base sm:text-lg text-gray-900 dark:text-white font-medium">
                      {movie.box_office}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
