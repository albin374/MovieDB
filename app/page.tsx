import { getAllMovies, getTopRatedMovies, getMoviesByGenre } from "@/lib/movies";
import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";

export default function Home() {
  const allMovies = getAllMovies();
  const topMovies = getTopRatedMovies(20);
  const trendingMovies = getTopRatedMovies(20).slice(5, 15);
  const actionMovies = getMoviesByGenre("Action").slice(0, 20);
  const dramaMovies = getMoviesByGenre("Drama").slice(0, 20);
  const crimeMovies = getMoviesByGenre("Crime").slice(0, 20);
  
  // Featured movie for hero banner
  const featuredMovie = topMovies[0];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
      {/* Hero Banner */}
      <HeroBanner movie={featuredMovie} />

      {/* Content Rows */}
      <div className="relative -mt-32 sm:-mt-40 md:-mt-48 lg:-mt-56 z-10">
        <div className="bg-white/95 dark:bg-black/95 backdrop-blur-sm pt-8 pb-16 transition-colors duration-300">
          <MovieRow
            title="Top Rated"
            movies={topMovies}
            viewAllLink="/top-rated"
          />
          <MovieRow
            title="Trending Now"
            movies={trendingMovies}
            viewAllLink="/movies"
          />
          <MovieRow
            title="Action Movies"
            movies={actionMovies}
            viewAllLink="/genres/action"
          />
          <MovieRow
            title="Drama"
            movies={dramaMovies}
            viewAllLink="/genres/drama"
          />
          <MovieRow
            title="Crime Thrillers"
            movies={crimeMovies}
            viewAllLink="/genres/crime"
          />
        </div>
      </div>
    </div>
  );
}

