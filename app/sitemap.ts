import { MetadataRoute } from "next";
import { getAllMovies, getAllGenres } from "@/lib/movies";
import { getMovieSlug } from "@/lib/movies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://your-domain.vercel.app"; // Update with your actual domain

  const movies = getAllMovies();
  const genres = getAllGenres();

  const movieUrls = movies.map((movie) => ({
    url: `${baseUrl}/movies/${getMovieSlug(movie)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const genreUrls = genres.map((genre) => ({
    url: `${baseUrl}/genres/${genre.toLowerCase().replace(/\s+/g, "-")}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/movies`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/genres`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/top-rated`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...movieUrls,
    ...genreUrls,
  ];
}




