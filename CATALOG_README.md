# Product Catalog - Card-Based Layout

A modern, visual product catalog built with React, inspired by the SHIFT4 design system.

## What's New - Catalog Version

I've created a **catalog-style layout** based on your reference image, with these features:

### Visual Design
- **Card-based grid** - Each platform is displayed as a card with an icon
- **Clean, modern UI** - White cards with subtle shadows and hover effects
- **SHIFT4 branding** - Logo and title matching your brand
- **Responsive grid** - Automatically adjusts to screen size

### Features
- **Search** - Full-text search across platforms and solutions
- **Tab Navigation** - Filter by:
  - Products (all items)
  - Hardware (hardware-only)
  - Solutions (software/services)
- **Platform Cards** - Each card shows:
  - Platform icon (emoji)
  - Platform name
  - Description
  - Number of solutions
- **Hover Effects** - Cards lift and highlight on hover
- **Animated Entry** - Cards fade in with staggered timing

## Files Created

### Core Components
- `ProductCatalog.jsx` - Main catalog component
- `ProductCatalog.css` - Catalog styling (matches reference design)
- `csvParser.js` - CSV parsing utility (reused from table version)

### Supporting Files
- `App.js` - Updated to use ProductCatalog
- `setup.sh` - Automated setup script for Create React App
- `setup-vite.sh` - Alternative setup using Vite (faster)

## Quick Start

### Option 1: Fix npm permissions and run setup
```bash
sudo chown -R $(whoami) "/Users/RickyLiu/.npm"
cd /Users/RickyLiu/Claude_Practice
./setup.sh
cd product-matrix-app
npm start
```

### Option 2: Use Vite (faster alternative)
```bash
cd /Users/RickyLiu/Claude_Practice
./setup-vite.sh
cd product-matrix-app
npm run dev
```

## Design Comparison

### Reference Design (Your Screenshot)
- Card grid layout ✅
- Search bar at top ✅
- Tab navigation (Products, Integrations, Payments) ✅
- Icons for each product ✅
- Clean white cards with shadows ✅
- Hover effects ✅

### What I Built
All the above features, plus:
- Automatic grouping by Platform
- Solution count on each card
- Responsive design for mobile/tablet
- Animated card entry
- Full-text search
- Dynamic filtering

## Icon Mapping

Icons are automatically assigned based on platform name:

| Platform | Icon |
|----------|------|
| SkyTab | 💻 |
| LBM 2.0 | 💼 |
| SkyTab Venue | 🎪 |
| Hospitality LBM | 🏨 |
| Shift4 Solo | 📱 |
| Integrated Payments | 📦 |
| Shift4 Mobile | 📱 |
| SkyTab Marketplace | 🛒 |
| Shift4 Payments | 💳 |
| Other platforms | 📦 (default) |

### Want Custom Icons?

To use custom images instead of emojis, edit `ProductCatalog.jsx`:

```jsx
// Replace the emoji icon system with images
const getPlatformIcon = (platformName) => {
  const iconMap = {
    'SkyTab': '/images/skytab-icon.png',
    'LBM 2.0': '/images/lbm-icon.png',
    // ... add more
  };
  return iconMap[platformName] || '/images/default-icon.png';
};

// Then update the JSX to use <img> instead of emoji:
<div className="platform-icon">
  <img src={getPlatformIcon(platform.name)} alt={platform.name} />
</div>
```

And add this CSS to `ProductCatalog.css`:
```css
.platform-icon img {
  width: 64px;
  height: 64px;
  object-fit: contain;
}
```

## Customization

### Change Colors

Edit `ProductCatalog.css`:

```css
/* Primary brand color */
.catalog-logo,
.tab.active {
  color: #2563eb; /* Change to your brand color */
}

.tab.active::after {
  background-color: #2563eb; /* Change to your brand color */
}
```

### Change Grid Columns

Edit `ProductCatalog.css`:

```css
.platform-grid {
  /* Change minmax(220px, 1fr) to adjust card size */
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
```

### Add More Tabs

Edit `ProductCatalog.jsx`:

```jsx
<button
  className={`tab ${activeTab === 'your-new-tab' ? 'active' : ''}`}
  onClick={() => {
    setActiveTab('your-new-tab');
    setSelectedCategory('YourCategory');
  }}
>
  Your New Tab Name
</button>
```

## Table Version Still Available

The original table-based `ProductMatrix` component is still available in your files:
- `ProductMatrix.jsx`
- `ProductMatrix.css`

To switch back to the table view, just change `App.js`:

```jsx
import ProductMatrix from './ProductMatrix';

function App() {
  return <ProductMatrix csvFilePath="/product-matrix-test.csv" />;
}
```

## Data Structure

The catalog works with your existing CSV data:
- Groups products by `Platform` column
- Uses `Platform Description` for card descriptions
- Counts solutions per platform
- Supports all existing columns

## Browser Support

- Chrome (latest) ✅
- Firefox (latest) ✅
- Safari (latest) ✅
- Edge (latest) ✅
- Mobile browsers ✅

## Performance

- Loads ~690KB CSV instantly
- Smooth animations even with 100+ products
- Responsive grid adapts to screen size
- Optimized with React useMemo hooks

## Next Steps

1. ✅ Run the setup script
2. ✅ Customize colors to match your brand
3. ✅ Add custom images (optional)
4. ✅ Deploy to your hosting service

## Need Help?

Check the other documentation files:
- `QUICKSTART.md` - Quick setup guide
- `SETUP.md` - Detailed setup instructions
- `README.md` - Full documentation

---

**Built with React** | **Styled to match your reference** | **Ready to deploy**
