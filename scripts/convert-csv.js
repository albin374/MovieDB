/**
 * Convert CSV to JSON for Movies dataset
 */

const fs = require("fs");
const path = require("path");

const csvPath = path.join(__dirname, "../data/Movies.csv");
const jsonPath = path.join(__dirname, "../data/movies.json");

if (!fs.existsSync(csvPath)) {
  console.error("Error: data/Movies.csv not found!");
  process.exit(1);
}

function parseCSVLine(line) {
  const values = [];
  let currentValue = "";
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        // Escaped quote
        currentValue += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      // End of field
      values.push(currentValue.trim());
      currentValue = "";
    } else {
      currentValue += char;
    }
  }
  
  // Add last value
  values.push(currentValue.trim());
  
  return values;
}

try {
  const csvText = fs.readFileSync(csvPath, "utf-8");
  const lines = csvText.split(/\r?\n/).filter(line => line.trim());
  
  if (lines.length === 0) {
    console.error("Error: CSV file is empty!");
    process.exit(1);
  }
  
  // Parse header
  const headers = parseCSVLine(lines[0]);
  console.log(`Found ${headers.length} columns: ${headers.join(", ")}`);
  
  // Parse data rows
  const movies = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const values = parseCSVLine(lines[i]);
    
    if (values.length !== headers.length) {
      console.warn(`Warning: Row ${i + 1} has ${values.length} values, expected ${headers.length}. Skipping...`);
      continue;
    }
    
    const movie = {};
    headers.forEach((header, index) => {
      let value = values[index] || "";
      
      // Convert numeric fields
      if (header === "rank" || header === "year") {
        value = parseInt(value) || 0;
      } else if (header === "rating") {
        value = parseFloat(value) || 0;
      }
      
      movie[header] = value;
    });
    
    movies.push(movie);
  }
  
  // Write JSON file
  fs.writeFileSync(jsonPath, JSON.stringify(movies, null, 2), "utf-8");
  
  console.log(`✅ Successfully converted ${movies.length} movies to JSON!`);
  console.log(`📁 Output saved to: ${jsonPath}`);
  console.log(`\nSample movie:`, JSON.stringify(movies[0], null, 2));
  
} catch (error) {
  console.error("Error processing data:", error);
  process.exit(1);
}




