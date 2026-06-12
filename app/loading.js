export default function Loading() {
  return (
    <div className="page-loading-shell">
      <div className="page-loading-bar" />
      <div className="page-loading-content">
        <div className="skeleton-heading" />
        <div className="skeleton-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-img" />
              <div className="skeleton-line skeleton-line-lg" />
              <div className="skeleton-line skeleton-line-sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
