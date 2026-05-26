export default function Pagination({ currentPage = 1, totalPages = 1 }) {
  const pages = [];

  // Build page numbers with ellipsis
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <nav aria-label="Pagination" className="pagination" id="pagination">
      <button
        type="button"
        className="pagination-btn pagination-prev"
        disabled={currentPage <= 1}
        aria-label="Previous page"
      >
        <span className="material-symbols-outlined">chevron_left</span>
      </button>

      {pages.map((page, index) => (
        page === '...' ? (
          <span key={`ellipsis-${index}`} className="pagination-ellipsis">…</span>
        ) : (
          <button
            key={page}
            type="button"
            className={`pagination-btn pagination-page ${page === currentPage ? 'active' : ''}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        )
      ))}

      <button
        type="button"
        className="pagination-btn pagination-next"
        disabled={currentPage >= totalPages}
        aria-label="Next page"
      >
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </nav>
  );
}
