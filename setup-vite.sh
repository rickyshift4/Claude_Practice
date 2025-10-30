#!/bin/bash

# Product Matrix Setup Script - Vite Version
# Faster and simpler alternative to Create React App

echo "========================================="
echo "Product Matrix Setup (Vite)"
echo "========================================="
echo ""

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

APP_NAME="product-matrix-app"
SOURCE_DIR="/Users/RickyLiu/Claude_Practice"
CSV_SOURCE="/Users/RickyLiu/Downloads/product-matrix-test.csv"

echo -e "${BLUE}Step 1: Creating Vite React app...${NC}"
echo ""

# Create Vite app
npm create vite@latest "$APP_NAME" -- --template react

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}Error: Failed to create Vite app${NC}"
    echo "Try running: sudo chown -R \$(whoami) ~/.npm"
    exit 1
fi

cd "$APP_NAME"

echo ""
echo -e "${GREEN}✓ Vite app created!${NC}"
echo ""

echo -e "${BLUE}Step 2: Installing dependencies...${NC}"
echo ""

npm install

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}Error: npm install failed${NC}"
    echo "Try running: sudo chown -R \$(whoami) ~/.npm"
    exit 1
fi

echo ""
echo -e "${GREEN}✓ Dependencies installed!${NC}"
echo ""

echo -e "${BLUE}Step 3: Copying component files...${NC}"
echo ""

# Copy component files
cp "$SOURCE_DIR/ProductCatalog.jsx" src/
cp "$SOURCE_DIR/ProductCatalog.css" src/
cp "$SOURCE_DIR/csvParser.js" src/

# Create updated App.jsx for Vite
cat > src/App.jsx << 'EOF'
import React from 'react';
import ProductCatalog from './ProductCatalog';
import './App.css';

function App() {
  return (
    <div className="App">
      <ProductCatalog csvFilePath="/product-matrix-test.csv" />
    </div>
  );
}

export default App;
EOF

# Copy App.css
cp "$SOURCE_DIR/App.css" src/

# Update main.jsx
cat > src/main.jsx << 'EOF'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
EOF

echo -e "${GREEN}✓ Component files copied!${NC}"
echo ""

echo -e "${BLUE}Step 4: Copying CSV file...${NC}"
echo ""

# Copy CSV to public
if [ -f "$CSV_SOURCE" ]; then
    cp "$CSV_SOURCE" public/product-matrix-test.csv
    echo -e "${GREEN}✓ CSV file copied!${NC}"
else
    echo -e "${YELLOW}⚠ Warning: CSV file not found${NC}"
fi

echo ""

echo -e "${BLUE}Step 5: Updating HTML...${NC}"
echo ""

# Update index.html
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Product Matrix</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
EOF

echo -e "${GREEN}✓ HTML updated!${NC}"
echo ""

echo -e "${BLUE}Step 6: Copying documentation...${NC}"
echo ""

cp "$SOURCE_DIR/README.md" .
cp "$SOURCE_DIR/SETUP.md" .

echo -e "${GREEN}✓ Documentation copied!${NC}"
echo ""

echo "========================================="
echo -e "${GREEN}Setup Complete!${NC}"
echo "========================================="
echo ""
echo "Your Product Matrix is ready!"
echo ""
echo "To start the app:"
echo -e "${BLUE}  cd $APP_NAME${NC}"
echo -e "${BLUE}  npm run dev${NC}"
echo ""
echo "The app will open at http://localhost:5173"
echo ""
echo "Note: Vite uses port 5173 (not 3000)"
echo ""
