# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Add Your Dataset

You have two options:

### Option A: JSON Format (Recommended)

1. Convert your dataset to JSON format matching the structure in `types/movie.ts`
2. Replace `data/movies.json` with your dataset file
3. Ensure it's a valid JSON array with 250 movie objects

### Option B: CSV Format

1. Place your CSV file at `data/movies.csv`
2. Run the conversion script:
   ```bash
   node scripts/process-data.js
   ```
3. The script will create `data/movies.json`

## Step 3: Verify Dataset Structure

Your dataset should have these columns/fields:
- rank, name, year, rating, genre, certificate, run_time
- tagline, budget, box_office
- casts, directors, writers
- link, link2 (image URLs)

See `DATASET.md` for detailed format information.

## Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site!

## Step 5: Build for Production

```bash
npm run build
npm start
```

## Step 6: Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Update `app/sitemap.ts` and `app/robots.ts` with your domain
4. Deploy!

## Troubleshooting

### Images not loading?
- Ensure `link` and `link2` contain valid image URLs
- Check that URLs are accessible (not behind authentication)
- The app will show a placeholder if images fail to load

### Build errors?
- Ensure `data/movies.json` exists and is valid JSON
- Check that all required fields are present in each movie object
- Run `npm run lint` to check for code issues

### Type errors?
- Verify your dataset matches the `Movie` interface in `types/movie.ts`
- Ensure numeric fields (rank, year, rating) are numbers, not strings




