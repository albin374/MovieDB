# MovieDB - Top 250 Movies Directory

A polished, modern movie directory website built with Next.js 14, TypeScript, and Tailwind CSS. Explore the top 250 movies with advanced filtering, search, and beautiful UI.

## 🚀 Features

- **Home Page**: Beautiful hero section with stats and featured movies
- **Movie Listing**: Advanced search, filters (genre, year, rating), and sorting
- **Movie Details**: Rich detail pages with cast, crew, financial info, and more
- **Genre Pages**: Browse movies by genre with dedicated pages
- **Top Rated**: Curated list of highest-rated movies
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive Design**: Mobile-first, works beautifully on all devices
- **SEO Optimized**: Metadata, sitemap, and robots.txt included
- **Static Generation**: Fast loading with Next.js SSG and ISR

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: Static JSON (no database required)
- **Deployment**: Vercel-ready

## 📦 Dataset

### Dataset Structure

The dataset contains 250 movies with the following columns:

- `rank`: Movie ranking (1-250)
- `name`: Movie title
- `year`: Release year
- `rating`: IMDB-style rating (0-10)
- `genre`: Comma-separated genres
- `certificate`: Age rating (PG, R, etc.)
- `run_time`: Movie duration
- `tagline`: Movie tagline
- `budget`: Production budget
- `box_office`: Box office earnings
- `casts`: Comma-separated cast members
- `directors`: Comma-separated directors
- `writers`: Comma-separated writers
- `link`: Primary poster image URL (from Google)
- `link2`: Alternative poster image URL (from Google)

### Dataset Source

The dataset is provided as a CSV/JSON file with 250 movies. The images (`link` and `link2`) are Google image URLs for movie posters.

### How to Add Your Dataset

1. Convert your CSV to JSON format
2. Replace `data/movies.json` with your dataset
3. Ensure the JSON structure matches the Movie interface in `types/movie.ts`

Example JSON structure:

```json
[
  {
    "rank": 1,
    "name": "The Shawshank Redemption",
    "year": 1994,
    "rating": 9.3,
    "genre": "Drama",
    "certificate": "R",
    "run_time": "142 min",
    "tagline": "Fear can hold you prisoner. Hope can set you free.",
    "budget": "$25 million",
    "box_office": "$58.3 million",
    "casts": "Tim Robbins, Morgan Freeman, Bob Gunton",
    "directors": "Frank Darabont",
    "writers": "Stephen King, Frank Darabont",
    "link": "https://example.com/poster1.jpg",
    "link2": "https://example.com/poster1-alt.jpg"
  }
]
```

### Data Processing Script

If you have a CSV file, you can use the provided script to convert it:

```bash
# Place your CSV file as data/movies.csv
# The script will convert it to JSON format
node scripts/process-data.js
```

## 🏃 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd raftlabs
```

2. Install dependencies:
```bash
npm install
```

3. Add your dataset:
   - Place your movies data in `data/movies.json`
   - Ensure it follows the structure described above

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
raftlabs/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── movies/            # Movie listing and detail pages
│   ├── genres/            # Genre pages
│   ├── top-rated/         # Top rated movies
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navigation.tsx     # Site navigation
│   ├── Footer.tsx         # Site footer
│   ├── MovieCard.tsx      # Movie card component
│   └── MovieFilters.tsx   # Filter component
├── lib/                   # Utility functions
│   └── movies.ts          # Movie data utilities
├── types/                 # TypeScript types
│   └── movie.ts           # Movie interface
├── data/                  # Static data
│   └── movies.json        # Movie dataset
└── public/                # Static assets
```

## 🎨 Design Features

- **Modern UI**: Inspired by Letterboxd and modern design systems
- **Gradient Hero**: Eye-catching gradient hero section
- **Card-based Layout**: Clean movie cards with hover effects
- **Smooth Animations**: Transitions and hover states
- **Dark Mode**: Full dark mode with system preference detection
- **Responsive Grid**: Adaptive grid layouts for all screen sizes

## 🔍 Features in Detail

### Search & Filters
- Real-time search across titles, directors, cast, and taglines
- Filter by genre, year, and minimum rating
- Sort by rating, year, rank, or name
- Ascending/descending sort order

### Special Pages
- **Best Movies by Genre**: `/genres/[genre]`
- **Top Rated Movies**: `/top-rated`
- **All Movies**: `/movies` with full filtering

### SEO Features
- Dynamic metadata for each page
- Sitemap generation
- Robots.txt configuration
- Open Graph tags

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will automatically detect Next.js and deploy
4. Update `sitemap.ts` and `robots.ts` with your domain

### Environment Variables

No environment variables required - the app uses static data.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🎯 Future Enhancements

- User favorites/watchlist
- Movie reviews and ratings
- Related movies suggestions
- Advanced filtering (multiple genres, date ranges)
- Movie comparisons
- Export to CSV/PDF

## 📄 License

This project is open source and available for use.

## 🙏 Acknowledgments

- Design inspiration from Letterboxd, TMDB, and modern design systems
- Built with Next.js, React, and Tailwind CSS
- Dataset: Top 250 Movies

---

Built with ❤️ using Next.js 14 and Tailwind CSS



