'use client';

import ProductCard from './ProductCard';

export default function ProductGrid({
  products = [],
  totalCount = 0,
  categoryName = 'All Products',
  sortBy = 'recommended',
  onSortChange,
  onFilterToggle,
}) {
  return (
    <div className="product-grid-container" id="product-grid">
      <div className="product-grid-header">
        <button
          type="button"
          className="btn btn-ghost mobile-filter-toggle"
          aria-label="Toggle Filters"
          onClick={onFilterToggle}
        >
          <span className="material-symbols-outlined">tune</span>
          Filter
        </button>
        <p className="results-count">
          <strong>{totalCount}</strong> products found in <span className="category-highlight">{categoryName}</span>
        </p>
        <div className="sort-control">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
