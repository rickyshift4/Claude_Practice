# Product Matrix - Interactive Filterable Table

A React component for displaying and filtering product data from a CSV file. This component provides a clean, modern interface with search, filtering, sorting, and expandable rows for detailed country availability information.

## Features

- **Search**: Full-text search across platforms, solutions, and descriptions
- **Filters**: Filter by category, tag, and development status
- **Sorting**: Click column headers to sort by any field
- **Expandable Rows**: Click the + button to view country availability details
- **Pagination**: Handles large datasets with paginated results (50 items per page)
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **Performance**: Optimized with React hooks (useMemo) for efficient filtering and sorting

## Files

- `ProductMatrix.jsx` - Main React component
- `ProductMatrix.css` - Styling for the component
- `csvParser.js` - CSV parsing utility functions
- `App.js` - Example usage
- `App.css` - Global styles

## Installation

### Option 1: Add to Existing React Project

1. Copy the following files to your React project:
   - `ProductMatrix.jsx`
   - `ProductMatrix.css`
   - `csvParser.js`

2. Place your CSV file in the `public` folder of your React app:
   ```
   public/product-matrix-test.csv
   ```

3. Import and use the component:
   ```jsx
   import ProductMatrix from './ProductMatrix';

   function App() {
     return <ProductMatrix csvFilePath="/product-matrix-test.csv" />;
   }
   ```

### Option 2: Create New React App

1. Create a new React app:
   ```bash
   npx create-react-app product-matrix
   cd product-matrix
   ```

2. Copy all the files into the `src` folder:
   - `ProductMatrix.jsx`
   - `ProductMatrix.css`
   - `csvParser.js`
   - `App.js` (replace existing)
   - `App.css` (replace existing)

3. Copy your CSV file to the `public` folder:
   ```bash
   cp /Users/RickyLiu/Downloads/product-matrix-test.csv public/
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Usage

### Basic Usage

```jsx
import ProductMatrix from './ProductMatrix';

function App() {
  return (
    <div className="App">
      <ProductMatrix csvFilePath="/product-matrix-test.csv" />
    </div>
  );
}
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `csvFilePath` | string | Yes | Path to the CSV file (relative to public folder) |

### CSV Format

The component expects a CSV file with the following structure:

**Row 1**: Column headers
**Row 2**: Column descriptions (automatically skipped)
**Row 3+**: Product data

Required columns:
- `Platform` - Parent product name
- `Solution` - Specific solution/feature name
- `Platform Description` / `Solution Description` - Product descriptions
- `Category` - Product category (e.g., Hardware, Solution)
- `Tag` - Product tags for categorization
- `Development` - Status (e.g., Ready, Coming Soon)
- `Vertical` - Target industry/vertical
- Country columns (US, Canada, UK, etc.) - Availability by country

## Features Breakdown

### Search Bar
- Searches across Platform, Solution, Platform Description, and Solution Description
- Case-insensitive
- Real-time filtering as you type

### Category Filter
- Dropdown to filter by product category
- Options generated dynamically from CSV data
- Example: Hardware, Solution

### Tag Filter
- Dropdown to filter by product tags
- Options generated dynamically from CSV data
- Example: Workstation, Handheld, Kitchen Display

### Status Filter
- Dropdown to filter by development status
- Options generated dynamically from CSV data
- Example: Ready, Coming Soon

### Sortable Columns
- Click any column header to sort by that column
- Click again to reverse sort direction
- Visual indicator (▲/▼) shows current sort state

### Expandable Rows
- Click the + button in the first column to expand a row
- Shows detailed country availability information
- Displays availability status with visual indicators:
  - ✓ = Available (green)
  - ◷ = Coming Soon (yellow)
  - ✗ = Unavailable (gray)
- Shows product notes if available

### Pagination
- 50 items per page by default
- Previous/Next buttons for navigation
- Shows current page and total pages
- Disabled state for first/last page

### Reset Filters
- "Reset Filters" button appears when any filter is active
- Clears all filters and returns to default view

## Customization

### Changing Items Per Page

Edit `ProductMatrix.jsx` line 27:
```jsx
const itemsPerPage = 50; // Change to your desired number
```

### Modifying Colors

Edit `ProductMatrix.css` to customize colors:
- Primary color: `#4f46e5` (purple-blue)
- Background: `#f8f9fa` (light gray)
- Success: `#15803d` (green)
- Warning: `#92400e` (amber)

### Adding More Filters

To add a new filter (e.g., Vertical):

1. Add state in `ProductMatrix.jsx`:
```jsx
const [selectedVertical, setSelectedVertical] = useState('');
```

2. Add filter dropdown in the JSX:
```jsx
<div className="filter-group">
  <label htmlFor="vertical">Vertical</label>
  <select
    id="vertical"
    value={selectedVertical}
    onChange={(e) => {
      setSelectedVertical(e.target.value);
      setCurrentPage(1);
    }}
  >
    <option value="">All Verticals</option>
    {filterOptions.verticals.map(v => (
      <option key={v} value={v}>{v}</option>
    ))}
  </select>
</div>
```

3. Add filter logic in `filteredProducts` useMemo:
```jsx
if (selectedVertical) {
  filtered = filtered.filter(product => product.Vertical === selectedVertical);
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Notes

- Large CSV files (100KB+) are supported
- Filtering and sorting use React's useMemo for optimization
- Virtual scrolling can be added for datasets with 10,000+ rows
- Country availability details load on-demand when rows are expanded

## Troubleshooting

### CSV file not loading
- Ensure the CSV file is in the `public` folder
- Check that the `csvFilePath` prop starts with `/`
- Verify the file path matches exactly (case-sensitive)

### Filters not working
- Check that your CSV has the expected column names
- Ensure row 2 (descriptions) is present in the CSV

### Styling issues
- Verify that `ProductMatrix.css` is imported
- Check for CSS conflicts with other stylesheets
- Clear browser cache and reload

## Future Enhancements

Potential features to add:
- Export filtered results to CSV
- Save filter preferences to localStorage
- Virtual scrolling for very large datasets
- Advanced filters (date ranges, multi-select tags)
- Column visibility toggles
- Bulk actions on selected rows
- Dark mode support

## License

This component is provided as-is for your use.
