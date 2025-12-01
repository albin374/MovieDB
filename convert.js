const fs = require("fs");

const csvPath = "./data/Movies.csv";
const jsonPath = "./data/movies.json";

function parseCSVLine(line) {
  const values = [];
  let currentValue = "";
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        currentValue += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(currentValue.trim());
      currentValue = "";
    } else {
      currentValue += char;
    }
  }
  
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
  
  const headers = parseCSVLine(lines[0]);
  const movies = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const values = parseCSVLine(lines[i]);
    
    if (values.length !== headers.length) {
      console.warn(`Warning: Row ${i + 1} has ${values.length} values, expected ${headers.length}`);
      continue;
    }
    
    const movie = {};
    headers.forEach((header, index) => {
      let value = values[index] || "";
      
      if (header === "rank" || header === "year") {
        value = parseInt(value) || 0;
      } else if (header === "rating") {
        value = parseFloat(value) || 0;
      }
      
      movie[header] = value;
    });
    
    movies.push(movie);
  }
  
  fs.writeFileSync(jsonPath, JSON.stringify(movies, null, 2), "utf-8");
  
  console.log(`✅ Converted ${movies.length} movies to JSON!`);
  console.log(`📁 Saved to: ${jsonPath}`);
  
} catch (error) {
  console.error("Error:", error.message);
  process.exit(1);
}




