# Convert CSV to JSON
$csvPath = "data\Movies.csv"
$jsonPath = "data\movies.json"

# Read CSV
$csv = Import-Csv -Path $csvPath

# Convert to JSON array
$movies = @()
foreach ($row in $csv) {
    $movie = @{
        rank = [int]$row.rank
        name = $row.name
        year = [int]$row.year
        rating = [double]$row.rating
        genre = $row.genre
        certificate = $row.certificate
        run_time = $row.run_time
        tagline = $row.tagline
        budget = $row.budget
        box_office = $row.box_office
        casts = $row.casts
        directors = $row.directors
        writers = $row.writers
        link = $row.link
        link2 = $row.link2
    }
    $movies += $movie
}

# Convert to JSON and save
$json = $movies | ConvertTo-Json -Depth 10
$json | Out-File -FilePath $jsonPath -Encoding utf8

Write-Host "✅ Converted $($movies.Count) movies to JSON!" -ForegroundColor Green
Write-Host "📁 Saved to: $jsonPath" -ForegroundColor Cyan




