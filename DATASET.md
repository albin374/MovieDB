# Dataset Information

## Dataset Format

Your dataset should be a JSON array of movie objects. Each movie object should have the following structure:

```json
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
```

## Field Descriptions

- **rank** (number): Movie ranking from 1-250
- **name** (string): Full movie title
- **year** (number): Release year (e.g., 1994)
- **rating** (number): Rating out of 10 (e.g., 9.3)
- **genre** (string): Comma-separated genres (e.g., "Drama, Crime" or just "Drama")
- **certificate** (string): Age rating (e.g., "R", "PG-13", "PG")
- **run_time** (string): Duration (e.g., "142 min", "2h 22min")
- **tagline** (string): Movie tagline (can be empty)
- **budget** (string): Production budget (e.g., "$25 million")
- **box_office** (string): Box office earnings (e.g., "$58.3 million")
- **casts** (string): Comma-separated cast members
- **directors** (string): Comma-separated directors
- **writers** (string): Comma-separated writers
- **link** (string): Primary poster image URL (Google image link)
- **link2** (string): Alternative poster image URL (Google image link)

## Converting CSV to JSON

If you have your data in CSV format:

1. Place your CSV file at `data/movies.csv`
2. Run the conversion script:
   ```bash
   node scripts/process-data.js
   ```
3. The JSON file will be created at `data/movies.json`

## CSV Format

Your CSV should have a header row with these exact column names:
```
rank,name,year,rating,genre,certificate,run_time,tagline,budget,box_office,casts,directors,writers,link,link2
```

## Image URLs

The `link` and `link2` fields should contain full URLs to movie poster images. These are typically Google image URLs. The app will:
- Use `link` as the primary image
- Fall back to `link2` if `link` fails
- Show a placeholder if both fail

## Example Dataset

A sample entry is included in `data/movies.json`. Replace it with your full dataset of 250 movies.




