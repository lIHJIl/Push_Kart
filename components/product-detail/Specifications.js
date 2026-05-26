export default function Specifications({ specs = {}, description = '' }) {
  const specEntries = Object.entries(specs);

  return (
    <div className="specifications" id="specifications">
      {/* Description */}
      {description && (
        <div className="product-description">
          <div className="description-header">
            <span className="material-symbols-outlined">description</span>
            <h4>Description</h4>
          </div>
          <p>{description}</p>
        </div>
      )}

      {/* Key Specs */}
      {specEntries.length > 0 && (
        <div className="specs-table">
          <div className="specs-header">
            <span className="material-symbols-outlined">tune</span>
            <h4>Key Specifications</h4>
          </div>
          <ul className="specs-list">
            {specEntries.map(([key, value]) => (
              <li key={key} className="spec-row">
                <span className="spec-key">{key}</span>
                <span className="spec-value">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
