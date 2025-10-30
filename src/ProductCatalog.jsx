import React, { useState, useEffect, useMemo } from 'react';
import { parseProductCSV, extractFilterOptions } from './csvParser';
import './ProductCatalog.css';

const ProductCatalog = ({ csvFilePath }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Load CSV data
  useEffect(() => {
    const loadCSV = async () => {
      try {
        setLoading(true);
        const response = await fetch(csvFilePath);

        if (!response.ok) {
          throw new Error('Failed to load CSV file');
        }

        const csvText = await response.text();
        const parsedProducts = parseProductCSV(csvText);
        setProducts(parsedProducts);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    loadCSV();
  }, [csvFilePath]);

  // Group products by platform
  const groupedProducts = useMemo(() => {
    const grouped = {};
    products.forEach(product => {
      const platform = product.Platform || 'Other';
      if (!grouped[platform]) {
        grouped[platform] = {
          name: platform,
          description: product['Platform Description'] || '',
          solutions: []
        };
      }
      grouped[platform].solutions.push(product);
    });
    return grouped;
  }, [products]);

  // Get unique platforms for display
  const platforms = useMemo(() => {
    return Object.values(groupedProducts);
  }, [groupedProducts]);

  // Filter platforms based on search and filters
  const filteredPlatforms = useMemo(() => {
    let filtered = platforms;

    // Apply search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(platform => {
        const matchesPlatform = platform.name.toLowerCase().includes(search) ||
                                platform.description.toLowerCase().includes(search);
        const matchesSolution = platform.solutions.some(s =>
          s.Solution?.toLowerCase().includes(search) ||
          s['Solution Description']?.toLowerCase().includes(search)
        );
        return matchesPlatform || matchesSolution;
      });
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.map(platform => ({
        ...platform,
        solutions: platform.solutions.filter(s => s.Category === selectedCategory)
      })).filter(platform => platform.solutions.length > 0);
    }

    return filtered;
  }, [platforms, searchTerm, selectedCategory]);

  // Extract filter options
  const filterOptions = useMemo(() => {
    return extractFilterOptions(products);
  }, [products]);

  // Get icon for platform
  const getPlatformIcon = (platformName) => {
    const iconMap = {
      'SkyTab': '💻',
      'LBM 2.0': '💼',
      'SkyTab Venue': '🎪',
      'Hospitality LBM': '🏨',
      'Shift4 Solo': '📱',
      'Integrated Payments': '📦',
      'Shift4 Mobile': '📱',
      'SkyTab Marketplace': '🛒',
      'Shift4 Payments': '💳'
    };
    return iconMap[platformName] || '📦';
  };

  if (loading) {
    return (
      <div className="catalog-container">
        <div className="catalog-loading">Loading product catalog...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-container">
        <div className="catalog-error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="catalog-container">
      {/* Header */}
      <div className="catalog-header">
        <div className="catalog-logo">SHIFT4</div>
        <h1 className="catalog-title">Product Catalog</h1>
        <p className="catalog-subtitle">
          Quickly see what's available in each region, the supported hardware, payment methods, integrations,
          and partner integration options — all in one place.
        </p>
      </div>

      {/* Search Bar */}
      <div className="catalog-search-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for anything"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="catalog-tabs">
        <button
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('all');
            setSelectedCategory('');
          }}
        >
          Products
        </button>
        <button
          className={`tab ${activeTab === 'hardware' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('hardware');
            setSelectedCategory('Hardware');
          }}
        >
          Hardware
        </button>
        <button
          className={`tab ${activeTab === 'solutions' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('solutions');
            setSelectedCategory('Solution');
          }}
        >
          Solutions
        </button>
      </div>

      {/* Product Grid */}
      <div className="catalog-content">
        {filteredPlatforms.length === 0 ? (
          <div className="no-results">
            <p>No products found matching your search.</p>
          </div>
        ) : (
          <div className="platform-grid">
            {filteredPlatforms.map((platform, index) => (
              <div key={index} className="platform-card">
                <div className="platform-icon">{getPlatformIcon(platform.name)}</div>
                <h3 className="platform-name">{platform.name}</h3>
                {platform.description && (
                  <p className="platform-description">{platform.description}</p>
                )}
                <div className="solution-count">
                  {platform.solutions.length} {platform.solutions.length === 1 ? 'solution' : 'solutions'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <div className="catalog-footer">
        <p className="results-count">
          Showing {filteredPlatforms.length} {filteredPlatforms.length === 1 ? 'platform' : 'platforms'}
        </p>
      </div>
    </div>
  );
};

export default ProductCatalog;
