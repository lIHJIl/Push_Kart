'use client';

import { useState, useMemo } from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FilterSidebar from '@/components/products/FilterSidebar';
import ProductGrid from '@/components/products/ProductGrid';
import Pagination from '@/components/products/Pagination';
import products from '@/data/products.json';
import categories from '@/data/categories.json';

const PRODUCTS_PER_PAGE = 6;

export default function ProductsPage() {
  // ── Filter State ──
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [sortBy, setSortBy] = useState('recommended');
  const [currentPage, setCurrentPage] = useState(1);

  // ── Filter Logic ──
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.includes(p.category.toLowerCase().replace(/\s*&\s*/g, '-').replace(/\s+/g, '-'))
      );
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Rating filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // In Stock filter
    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => {
          const badgeOrder = { NEW: 0, SALE: 1, POPULAR: 2 };
          const aOrder = badgeOrder[a.badge] ?? 3;
          const bOrder = badgeOrder[b.badge] ?? 3;
          return aOrder - bOrder;
        });
        break;
      default:
        // 'recommended' = default order
        break;
    }

    return result;
  }, [selectedCategories, maxPrice, minRating, inStockOnly, sortBy]);

  // ── Pagination Logic ──
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));
  const displayProducts = filteredProducts.slice(
    (safeCurrentPage - 1) * PRODUCTS_PER_PAGE,
    safeCurrentPage * PRODUCTS_PER_PAGE
  );

  // ── Determine category name for display ──
  const categoryName = selectedCategories.length === 1
    ? categories.find((c) => c.id === selectedCategories[0])?.name || 'All Products'
    : 'All Products';

  // ── Filter Handlers ──
  const handleCategoryChange = (categoryId, checked) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)
    );
    setCurrentPage(1);
  };

  const handlePriceChange = (value) => {
    setMaxPrice(value);
    setCurrentPage(1);
  };

  const handleRatingChange = (value) => {
    setMinRating(value);
    setCurrentPage(1);
  };

  const handleStockChange = (checked) => {
    setInStockOnly(checked);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
  };

  return (
    <div className="products-page">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products' },
        ]}
      />

      <div className="products-layout">
        <FilterSidebar
          categories={categories}
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
          maxPrice={maxPrice}
          onPriceChange={handlePriceChange}
          minRating={minRating}
          onRatingChange={handleRatingChange}
          inStockOnly={inStockOnly}
          onStockChange={handleStockChange}
          onApply={handleApplyFilters}
        />

        <div className="products-main">
          <ProductGrid
            products={displayProducts}
            totalCount={filteredProducts.length}
            categoryName={categoryName}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />
          {filteredProducts.length === 0 ? (
            <div className="no-results">
              <span className="material-symbols-outlined no-results-icon">search_off</span>
              <h3>No products match your filters</h3>
              <p>Try adjusting your filters or browse all products.</p>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setSelectedCategories([]);
                  setMaxPrice(500);
                  setMinRating(0);
                  setInStockOnly(false);
                  setSortBy('recommended');
                  setCurrentPage(1);
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <Pagination
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
