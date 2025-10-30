/**
 * CSV Parser for Product Matrix
 * Parses CSV file and transforms it into structured product data
 */

export const parseProductCSV = (csvText) => {
  const lines = csvText.split('\n').filter(line => line.trim());

  if (lines.length < 3) {
    throw new Error('Invalid CSV format: insufficient data');
  }

  // First line: headers
  const headers = parseCSVLine(lines[0]);

  // Second line: descriptions (we'll skip this for data parsing)
  // Third line onwards: actual data

  const products = [];

  for (let i = 2; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);

    if (values.length === 0 || !values[0]) {
      continue; // Skip empty lines
    }

    const product = {};
    headers.forEach((header, index) => {
      product[header] = values[index] || '';
    });

    products.push(product);
  }

  return products;
};

/**
 * Parse a single CSV line, handling quoted fields with commas
 */
const parseCSVLine = (line) => {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        current += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  // Add last field
  result.push(current.trim());

  return result;
};

/**
 * Extract unique values for filter options
 */
export const extractFilterOptions = (products) => {
  const categories = new Set();
  const tags = new Set();
  const platforms = new Set();
  const statuses = new Set();
  const verticals = new Set();

  products.forEach(product => {
    if (product.Category) categories.add(product.Category);
    if (product.Tag) tags.add(product.Tag);
    if (product.Platform) platforms.add(product.Platform);
    if (product.Development) statuses.add(product.Development);
    if (product.Vertical) verticals.add(product.Vertical);
  });

  return {
    categories: Array.from(categories).sort(),
    tags: Array.from(tags).sort(),
    platforms: Array.from(platforms).sort(),
    statuses: Array.from(statuses).sort(),
    verticals: Array.from(verticals).sort()
  };
};

/**
 * Get country column names from headers
 */
export const getCountryColumns = (products) => {
  if (products.length === 0) return [];

  const sampleProduct = products[0];
  const countryColumns = [];

  // Country columns start after "Vertical" and end before "Notes / Links"
  const keys = Object.keys(sampleProduct);
  const verticalIndex = keys.indexOf('Vertical');
  const notesIndex = keys.indexOf('Notes / Links');

  if (verticalIndex > -1 && notesIndex > -1) {
    for (let i = verticalIndex + 1; i < notesIndex; i++) {
      countryColumns.push(keys[i]);
    }
  }

  return countryColumns;
};
