# Quick Setup Guide

Follow these steps to get your Product Matrix up and running.

## Method 1: Create React App (Recommended for New Projects)

### Step 1: Create a new React app
```bash
npx create-react-app product-matrix-app
cd product-matrix-app
```

### Step 2: Copy the component files
Copy these files from `/Users/RickyLiu/Claude_Practice/` to `src/`:
- `ProductMatrix.jsx`
- `ProductMatrix.css`
- `csvParser.js`
- `App.js` (replace the existing one)
- `App.css` (replace the existing one)

### Step 3: Copy your CSV file
```bash
cp /Users/RickyLiu/Downloads/product-matrix-test.csv public/product-matrix-test.csv
```

### Step 4: Start the development server
```bash
npm start
```

Your app should now be running at `http://localhost:3000`

---

## Method 2: Add to Existing React Project

### Step 1: Copy component files to your project
Copy to your `src` folder:
- `ProductMatrix.jsx`
- `ProductMatrix.css`
- `csvParser.js`

### Step 2: Copy CSV to public folder
```bash
cp /Users/RickyLiu/Downloads/product-matrix-test.csv public/product-matrix-test.csv
```

### Step 3: Import and use in your app
```jsx
import ProductMatrix from './ProductMatrix';

function YourComponent() {
  return (
    <div>
      <ProductMatrix csvFilePath="/product-matrix-test.csv" />
    </div>
  );
}
```

---

## Method 3: Standalone HTML (No Build Step)

If you want to use this without a build process, you'll need to:

1. Convert the React component to use UMD React builds
2. Use Babel standalone for JSX transformation
3. Load the CSV differently (via fetch or data URL)

**Note:** This approach is not recommended for production but can work for quick demos.

---

## Verify Installation

Once running, you should see:

1. ✅ A header showing "Product Matrix" with product count
2. ✅ Filter controls: Search bar, Category, Tag, and Status dropdowns
3. ✅ A table with your products
4. ✅ Sortable columns (click headers to sort)
5. ✅ Expandable rows with + buttons
6. ✅ Pagination controls at the bottom

---

## Troubleshooting

### "Module not found" errors
- Make sure all files are in the `src` folder
- Check that imports use `./` prefix for local files

### CSV not loading
- Verify the CSV is in the `public` folder
- Check that the path in `csvFilePath` prop starts with `/`
- Open browser DevTools Network tab to see if fetch succeeds

### Blank page
- Open browser console (F12) to see any errors
- Ensure you have React 16.8+ (hooks support)
- Check that `ProductMatrix.css` is imported

### Styling looks wrong
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Verify both `App.css` and `ProductMatrix.css` are imported
- Check for CSS conflicts with other stylesheets

---

## Next Steps

Once you have it running, you can:

1. **Customize styling**: Edit `ProductMatrix.css` to match your brand
2. **Add more filters**: Follow the README to add custom filters
3. **Adjust pagination**: Change `itemsPerPage` in `ProductMatrix.jsx`
4. **Export data**: Add export functionality for filtered results
5. **Deploy**: Run `npm run build` and deploy to your hosting service

---

## Need Help?

Check the detailed `README.md` for:
- Full feature documentation
- Customization guides
- API reference
- Performance tips

Happy coding!
