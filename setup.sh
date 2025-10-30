#!/bin/bash

# Product Matrix Setup Script
# This script creates a fresh React app and sets up your Product Matrix component

echo "========================================="
echo "Product Matrix Setup Script"
echo "========================================="
echo ""

# Set colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="product-matrix-app"
SOURCE_DIR="/Users/RickyLiu/Claude_Practice"
CSV_SOURCE="/Users/RickyLiu/Downloads/product-matrix-test.csv"

echo -e "${BLUE}Step 1: Creating new React app...${NC}"
echo "This may take a few minutes..."
echo ""

# Create React app
npx create-react-app "$APP_NAME"

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}Error: Failed to create React app${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✓ React app created successfully!${NC}"
echo ""

# Navigate into the app directory
cd "$APP_NAME"

echo -e "${BLUE}Step 2: Copying component files...${NC}"
echo ""

# Copy component files to src
cp "$SOURCE_DIR/ProductCatalog.jsx" src/
cp "$SOURCE_DIR/ProductCatalog.css" src/
cp "$SOURCE_DIR/csvParser.js" src/
cp "$SOURCE_DIR/App.js" src/
cp "$SOURCE_DIR/App.css" src/
cp "$SOURCE_DIR/index.js" src/

echo -e "${GREEN}✓ Component files copied to src/${NC}"
echo ""

echo -e "${BLUE}Step 3: Copying CSV file...${NC}"
echo ""

# Copy CSV to public folder
if [ -f "$CSV_SOURCE" ]; then
    cp "$CSV_SOURCE" public/product-matrix-test.csv
    echo -e "${GREEN}✓ CSV file copied to public/${NC}"
else
    echo -e "${YELLOW}⚠ Warning: CSV file not found at $CSV_SOURCE${NC}"
    echo "You'll need to manually copy your CSV file to public/product-matrix-test.csv"
fi

echo ""

echo -e "${BLUE}Step 4: Updating index.html...${NC}"
echo ""

# Copy index.html to public
cp "$SOURCE_DIR/index.html" public/index.html

echo -e "${GREEN}✓ index.html updated${NC}"
echo ""

echo -e "${BLUE}Step 5: Copying documentation...${NC}"
echo ""

# Copy documentation
cp "$SOURCE_DIR/README.md" .
cp "$SOURCE_DIR/SETUP.md" .

echo -e "${GREEN}✓ Documentation copied${NC}"
echo ""

echo "========================================="
echo -e "${GREEN}Setup Complete!${NC}"
echo "========================================="
echo ""
echo "Your Product Matrix app is ready!"
echo ""
echo "To start the app:"
echo -e "${BLUE}  cd $APP_NAME${NC}"
echo -e "${BLUE}  npm start${NC}"
echo ""
echo "The app will open at http://localhost:3000"
echo ""
echo "Files created:"
echo "  - ProductCatalog.jsx (catalog component)"
echo "  - ProductCatalog.css (catalog styling)"
echo "  - csvParser.js (CSV parser utility)"
echo "  - App.js (example usage)"
echo "  - public/product-matrix-test.csv (your data)"
echo "  - README.md (full documentation)"
echo "  - SETUP.md (setup guide)"
echo ""
echo "Happy coding!"
echo ""
