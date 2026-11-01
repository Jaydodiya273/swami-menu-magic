
import fs from "node:fs";
import path from "node:path";

const menuFile = "src/data/menu.ts";
const imageFolder = "public/images/dishes";
const outputFile = "src/data/dish-images.local.json";

const menu = fs.readFileSync(menuFile, "utf8");

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp"];

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Extract dish IDs and names from menu.ts
const dishes = [...menu.matchAll(
  /id:\s*"([^"]+)"\s*,\s*name:\s*"([^"]+)"/g
)].map(match => ({
  id: match[1],
  name: match[2]
}));

// Read actual image files
const files = fs.readdirSync(imageFolder).filter(file =>
  imageExtensions.includes(path.extname(file).toLowerCase())
);

const imageLookup = new Map();

for (const file of files) {
  const filename = path.parse(file).name;
  const key = normalize(filename);

  if (!imageLookup.has(key)) {
    imageLookup.set(key, file);
  }
}

// Match dish names with filenames
const mapping = {};
const unmatched = [];

for (const dish of dishes) {
  const file = imageLookup.get(normalize(dish.name));

  if (file) {
    mapping[dish.id] = `/images/dishes/${encodeURIComponent(file)}`;
  } else {
    unmatched.push(dish.name);
  }
}

// Save the mapping
fs.writeFileSync(
  outputFile,
  JSON.stringify(mapping, null, 2)
);

console.log("\nIMAGE MATCHING COMPLETE");
console.log("-----------------------");
console.log("Total dishes:", dishes.length);
console.log("Available image files:", files.length);
console.log("Successfully matched:", Object.keys(mapping).length);
console.log("Without individual photos:", unmatched.length);

console.log("\nUNMATCHED DISHES:");
unmatched.forEach(name => console.log("-", name));

console.log("\nMapping saved to:", outputFile);
