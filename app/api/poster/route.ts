import { NextRequest, NextResponse } from "next/server";

const TMDB_API_KEY = "fed83661e864fb65c160b3ffad9ed142";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const title = searchParams.get("title");
  const year = searchParams.get("year");

  if (!title) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  try {
    // Build TMDb API search URL
    let apiUrl = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(title)}`;
    if (year) {
      apiUrl += `&year=${year}`;
    }

    const response = await fetch(apiUrl, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });
    
    if (!response.ok) {
      console.error(`TMDb API returned ${response.status} for title: ${title}`);
      return NextResponse.json({
        poster: "https://via.placeholder.com/300x450/1f2937/9ca3af?text=No+Image",
      });
    }

    const data = await response.json();

    // TMDb returns results in a 'results' array
    if (data.results && data.results.length > 0) {
      // Find the best match (first result, or match by year if provided)
      let movie = data.results[0];
      
      if (year) {
        // Try to find exact year match
        const yearMatch = data.results.find(
          (m: any) => m.release_date && m.release_date.startsWith(year)
        );
        if (yearMatch) {
          movie = yearMatch;
        }
      }

      // Check if movie has a poster
      if (movie.poster_path) {
        const posterUrl = `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`;
        return NextResponse.json({ poster: posterUrl });
      }
    }

    // If no results with year, try without year
    if (year) {
      const apiUrlNoYear = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(title)}`;
      const response2 = await fetch(apiUrlNoYear, {
        next: { revalidate: 86400 },
      });
      
      if (response2.ok) {
        const data2 = await response2.json();
        if (data2.results && data2.results.length > 0) {
          const movie = data2.results[0];
          if (movie.poster_path) {
            const posterUrl = `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`;
            return NextResponse.json({ poster: posterUrl });
          }
        }
      }
    }

    // Return placeholder if no poster found
    return NextResponse.json({
      poster: "https://via.placeholder.com/300x450/1f2937/9ca3af?text=No+Image",
    });
  } catch (error) {
    console.error("TMDb API error:", error);
    return NextResponse.json({
      poster: "https://via.placeholder.com/300x450/1f2937/9ca3af?text=No+Image",
    });
  }
}

