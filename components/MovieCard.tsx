import Link from "next/link";
import { Movie } from "@/types/movie";
import { getMovieSlug } from "@/lib/movies";
import MovieImage from "./MovieImage";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const slug = getMovieSlug(movie);

  return (
    <Link
      href={`/movies/${slug}`}
      className="group block relative rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:z-10"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-900 rounded-lg">
        <MovieImage
          title={movie.name}
          year={movie.year}
          alt={movie.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 140px, (max-width: 1200px) 180px, 200px"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-red-600/90 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 border border-red-500/50 shadow-lg">
          <svg
            className="w-3 h-3 text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {movie.rating}
        </div>

        {/* Hover Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black via-red-900/20 to-transparent border-t border-red-600/30">
          <h3 className="font-bold text-sm text-white mb-1 line-clamp-2">
            {movie.name}
          </h3>
          <p className="text-xs text-gray-300">
            {movie.year} • {movie.genre.split(",")[0]}
          </p>
        </div>
      </div>
    </Link>
  );
}

