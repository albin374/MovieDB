/**
 * Script to convert CSV movie data to JSON format
 * Usage: node scripts/process-data.js
 * 
 * Place your CSV file at data/movies.csv
 * Output will be saved to data/movies.json
 */

const fs = require("fs");
const path = require("path");

const csvPath = path.join(__dirname, "../data/movies.csv");
const jsonPath = path.join(__dirname, "../data/movies.json");

if (!fs.existsSync(csvPath)) {
  console.error("Error: data/movies.csv not found!");
  console.log("Please place your CSV file at data/movies.csv");
  process.exit(1);
}

function parseCSV(csvText) {
  const lines = csvText.split("\n");
  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  
  const movies = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const values = [];
    let currentValue = "";
    let inQuotes = false;
    
    for (let char of lines[i]) {
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(currentValue.trim());
        currentValue = "";
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim());
    
    if (values.length === headers.length) {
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
  }
  
  return movies;
}

try {
  const csvText = fs.readFileSync(csvPath, "utf-8");
  const movies = parseCSV(csvText);
  
  fs.writeFileSync(jsonPath, JSON.stringify(movies, null, 2), "utf-8");
  
  console.log(`✅ Successfully converted ${movies.length} movies to JSON!`);
  console.log(`📁 Output saved to: ${jsonPath}`);
} catch (error) {
  console.error("Error processing data:", error);
  process.exit(1);
}




