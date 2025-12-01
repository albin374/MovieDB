export interface Movie {
  rank: number;
  name: string;
  year: number;
  rating: number;
  genre: string;
  certificate: string;
  run_time: string;
  tagline: string;
  budget: string;
  box_office: string;
  casts: string;
  directors: string;
  writers: string;
  link: string;
  link2: string;
}

export interface MovieFilters {
  search?: string;
  genre?: string;
  year?: string;
  rating?: string;
  sortBy?: "rating" | "year" | "rank" | "name";
  sortOrder?: "asc" | "desc";
}




