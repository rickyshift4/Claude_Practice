import React, { useState, useEffect, useMemo } from 'react';
import { parseProductCSV, extractFilterOptions, getCountryColumns } from './csvParser';
import './ProductMatrix.css';

const ProductMatrix = ({ csvFilePath }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Sort state
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Expanded row state for country details
  const [expandedRows, setExpandedRows] = useState(new Set());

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

  // Extract filter options
  const filterOptions = useMemo(() => {
    return extractFilterOptions(products);
  }, [products]);

  const countryColumns = useMemo(() => {
    return getCountryColumns(products);
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Apply search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(product => {
        return (
          product.Platform?.toLowerCase().includes(search) ||
          product.Solution?.toLowerCase().includes(search) ||
          product['Platform Description']?.toLowerCase().includes(search) ||
          product['Solution Description']?.toLowerCase().includes(search)
        );
      });
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(product => product.Category === selectedCategory);
    }

    // Apply tag filter
    if (selectedTag) {
      filtered = filtered.filter(product => product.Tag === selectedTag);
    }

    // Apply status filter
    if (selectedStatus) {
      filtered = filtered.filter(product => product.Development === selectedStatus);
    }

    // Apply sorting
    if (sortColumn) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortColumn] || '';
        const bVal = b[sortColumn] || '';

        if (sortDirection === 'asc') {
          return aVal.localeCompare(bVal);
        } else {
          return bVal.localeCompare(aVal);
        }
      });
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, selectedTag, selectedStatus, sortColumn, sortDirection]);

  // Paginate results
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Handle sort
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  // Handle row expansion
  const toggleRowExpansion = (index) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRows(newExpanded);
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedTag('');
    setSelectedStatus('');
    setSortColumn('');
    setSortDirection('asc');
    setCurrentPage(1);
  };

  // Check if any filters are active
  const hasActiveFilters = searchTerm || selectedCategory || selectedTag || selectedStatus;

  if (loading) {
    return <div className="product-matrix-loading">Loading products...</div>;
  }

  if (error) {
    return <div className="product-matrix-error">Error: {error}</div>;
  }

  return (
    <div className="product-matrix">
      <div className="product-matrix-header">
        <h1>Product Matrix</h1>
        <div className="product-matrix-stats">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      <div className="product-matrix-filters">
        <div className="filter-row">
          <div className="filter-group search-group">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="text"
              placeholder="Search platforms, solutions, descriptions..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Categories</option>
              {filterOptions.categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="tag">Tag</label>
            <select
              id="tag"
              value={selectedTag}
              onChange={(e) => {
                setSelectedTag(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Tags</option>
              {filterOptions.tags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Statuses</option>
              {filterOptions.statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button onClick={resetFilters} className="reset-button">
              Reset Filters
            </button>
          )}
        </div>
      </div>

      <div className="product-matrix-table-wrapper">
        <table className="product-matrix-table">
          <thead>
            <tr>
              <th></th>
              <th onClick={() => handleSort('Platform')} className="sortable">
                Platform {sortColumn === 'Platform' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th onClick={() => handleSort('Solution')} className="sortable">
                Solution {sortColumn === 'Solution' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th>Description</th>
              <th onClick={() => handleSort('Category')} className="sortable">
                Category {sortColumn === 'Category' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th onClick={() => handleSort('Tag')} className="sortable">
                Tag {sortColumn === 'Tag' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th onClick={() => handleSort('Development')} className="sortable">
                Status {sortColumn === 'Development' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th>Hardware</th>
              <th onClick={() => handleSort('Vertical')} className="sortable">
                Vertical {sortColumn === 'Vertical' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan="9" className="no-results">
                  No products found matching your filters.
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product, index) => (
                <React.Fragment key={index}>
                  <tr>
                    <td>
                      <button
                        className="expand-button"
                        onClick={() => toggleRowExpansion(index)}
                        aria-label="Toggle country availability"
                      >
                        {expandedRows.has(index) ? '−' : '+'}
                      </button>
                    </td>
                    <td className="platform-cell">{product.Platform}</td>
                    <td className="solution-cell">{product.Solution}</td>
                    <td className="description-cell">
                      {product['Solution Description'] || product['Platform Description']}
                    </td>
                    <td>
                      <span className={`badge category-${product.Category?.toLowerCase()}`}>
                        {product.Category}
                      </span>
                    </td>
                    <td>
                      <span className="badge tag-badge">
                        {product.Tag}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge status-${product.Development?.toLowerCase().replace(/\s+/g, '-')}`}>
                        {product.Development}
                      </span>
                    </td>
                    <td className="hardware-cell">
                      {product['Hardware Family'] && (
                        <div>
                          {product['Hardware Family']}
                          {product.Model && ` ${product.Model}`}
                        </div>
                      )}
                    </td>
                    <td>{product.Vertical}</td>
                  </tr>
                  {expandedRows.has(index) && (
                    <tr className="expanded-row">
                      <td colSpan="9">
                        <div className="country-availability">
                          <h4>Country Availability</h4>
                          <div className="country-grid">
                            {countryColumns.map(country => {
                              const value = product[country];
                              const isAvailable = value === 'TRUE' || value === 'true';
                              const isComingSoon = value?.includes('Coming Soon');

                              return (
                                <div
                                  key={country}
                                  className={`country-item ${isAvailable ? 'available' : isComingSoon ? 'coming-soon' : 'unavailable'}`}
                                >
                                  <span className="country-name">{country}</span>
                                  <span className="country-status">
                                    {isAvailable ? '✓' : isComingSoon ? '◷' : '✗'}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                          {product['Notes / Links'] && (
                            <div className="product-notes">
                              <strong>Notes:</strong> {product['Notes / Links']}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="product-matrix-pagination">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-button"
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-button"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductMatrix;
