# Quick Start - Product Catalog (Card-Based Layout)

I've created an automated setup script for your catalog-style product display!

## Run the Setup Script

Open your terminal and run:

```bash
cd /Users/RickyLiu/Claude_Practice
./setup.sh
```

That's it! The script will:
1. ✅ Create a fresh React app called `product-matrix-app`
2. ✅ Copy all component files to the right locations
3. ✅ Copy your CSV file to the public folder
4. ✅ Copy documentation files

## After Setup Completes

```bash
cd product-matrix-app
npm start
```

Your Product Matrix will open at `http://localhost:3000`

---

## Manual Setup (If Script Doesn't Work)

If the script has issues, you can run these commands manually:

```bash
# Create React app
npx create-react-app product-matrix-app
cd product-matrix-app

# Copy component files
cp /Users/RickyLiu/Claude_Practice/ProductCatalog.jsx src/
cp /Users/RickyLiu/Claude_Practice/ProductCatalog.css src/
cp /Users/RickyLiu/Claude_Practice/csvParser.js src/
cp /Users/RickyLiu/Claude_Practice/App.js src/
cp /Users/RickyLiu/Claude_Practice/App.css src/
cp /Users/RickyLiu/Claude_Practice/index.js src/
cp /Users/RickyLiu/Claude_Practice/index.html public/

# Copy CSV file
cp /Users/RickyLiu/Downloads/product-matrix-test.csv public/

# Copy documentation
cp /Users/RickyLiu/Claude_Practice/README.md .
cp /Users/RickyLiu/Claude_Practice/SETUP.md .

# Start the app
npm start
```

---

## What You'll See

Once running, your Product Catalog will have:

- **SHIFT4 branding** - Logo and title matching your reference design
- **Search bar** - Search across all products and platforms
- **Tab navigation** - Filter by Products, Hardware, or Solutions
- **Card-based grid** - Visual cards with icons for each platform
- **Hover effects** - Cards lift and highlight on hover
- **Responsive design** - Works on desktop, tablet, and mobile

---

## Troubleshooting

**Script fails at "create-react-app":**
- Make sure you have Node.js 14+ installed: `node --version`
- Install npx if needed: `npm install -g npx`

**Permission errors:**
- Run: `chmod +x /Users/RickyLiu/Claude_Practice/setup.sh`

**CSV file not found:**
- The script will warn you
- Manually copy CSV: `cp /Users/RickyLiu/Downloads/product-matrix-test.csv product-matrix-app/public/`

---

## Ready to Go!

Run the setup script and you'll have your Product Matrix up and running in minutes!

```bash
cd /Users/RickyLiu/Claude_Practice
./setup.sh
```
