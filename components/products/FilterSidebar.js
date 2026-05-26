export default function FilterSidebar({ categories = [] }) {
  return (
    <aside className="filter-sidebar" id="filter-sidebar">
      <div className="filter-header">
        <span className="material-symbols-outlined">tune</span>
        <h2 className="filter-title">Filter Products</h2>
      </div>

      {/* Category Filter */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Categories</legend>
        {categories.map((cat) => (
          <label key={cat.id} className="filter-checkbox">
            <input type="checkbox" name="category" value={cat.id} />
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
          max="100"
          defaultValue="50"
          className="price-range-slider"
          aria-label="Maximum price"
        />
        <div className="price-range-labels">
          <span>$0</span>
          <span>$50</span>
          <span>$100+</span>
        </div>
      </fieldset>

      {/* Rating Filter */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Rating</legend>
        <label className="filter-rating-option">
          <input type="radio" name="rating" value="4" />
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span>&amp; Up</span>
        </label>
        <label className="filter-rating-option">
          <input type="radio" name="rating" value="3" />
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star</span>
          <span className="material-symbols-outlined">star_border</span>
          <span>&amp; Up</span>
        </label>
      </fieldset>

      {/* In Stock Toggle */}
      <div className="filter-group filter-toggle-group">
        <span className="filter-group-title">In Stock Only</span>
        <label className="toggle-switch">
          <input type="checkbox" defaultChecked />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {/* Apply Button */}
      <button type="button" className="btn btn-primary filter-apply-btn">
        <span className="material-symbols-outlined">check</span>
        Apply Filters
      </button>
    </aside>
  );
}
