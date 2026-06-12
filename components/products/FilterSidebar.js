'use client';

export default function FilterSidebar({
  categories = [],
  selectedCategories = [],
  onCategoryChange,
  maxPrice = 40000,
  onPriceChange,
  minRating = 0,
  onRatingChange,
  inStockOnly = true,
  onStockChange,
  onApply,
  onClose,
}) {
  const priceLabels = maxPrice >= 40000 ? '₹40,000+' : `₹${maxPrice}`;

  return (
    <aside className="filter-sidebar" id="filter-sidebar">
      <div className="filter-header">
        <span className="material-symbols-outlined">tune</span>
        <h2 className="filter-title">Filter Products</h2>
        {onClose && (
          <button
            type="button"
            className="filter-close-btn"
            aria-label="Close filters"
            onClick={onClose}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Categories</legend>
        {categories.map((cat) => (
          <label key={cat.id} className="filter-checkbox">
            <input
              type="checkbox"
              name="category"
              value={cat.id}
              checked={selectedCategories.includes(cat.id)}
              onChange={(e) => onCategoryChange(cat.id, e.target.checked)}
            />
            <span>{cat.name}</span>
          </label>
        ))}
      </fieldset>

      {/* Price Range Filter */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Price Range</legend>
        <input
          type="range"
          min="0"
          max="40000"
          step="800"
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="price-range-slider"
          aria-label="Maximum price"
        />
        <div className="price-range-labels">
          <span>₹0</span>
          <span className="price-range-current">{priceLabels}</span>
        </div>
      </fieldset>

      {/* Rating Filter */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Rating</legend>
        {[4, 3, 2, 1].map((ratingValue) => (
          <label key={ratingValue} className="filter-rating-option">
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              checked={minRating === ratingValue}
              onChange={() => onRatingChange(ratingValue)}
            />
            <span className="rating-stars-filter">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`material-symbols-outlined ${star <= ratingValue ? 'star-filled-filter' : 'star-empty-filter'}`}
                >
                  {star <= ratingValue ? 'star' : 'star_border'}
                </span>
              ))}
            </span>
            <span>&amp; Up</span>
          </label>
        ))}
        <label className="filter-rating-option">
          <input
            type="radio"
            name="rating"
            value="0"
            checked={minRating === 0}
            onChange={() => onRatingChange(0)}
          />
          <span>All Ratings</span>
        </label>
      </fieldset>

      {/* In Stock Toggle */}
      <div className="filter-group filter-toggle-group">
        <span className="filter-group-title">In Stock Only</span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onStockChange(e.target.checked)}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {/* Apply Button */}
      <button type="button" className="btn btn-primary filter-apply-btn" onClick={onApply}>
        <span className="material-symbols-outlined">check</span>
        Apply Filters
      </button>
    </aside>
  );
}
