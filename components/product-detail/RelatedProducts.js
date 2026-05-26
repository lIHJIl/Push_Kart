import ProductCard from '@/components/products/ProductCard';

export default function RelatedProducts({ products = [], title = 'Customers Also Bought' }) {
  return (
    <section className="related-products" id="related-products">
      <div className="related-header">
        <h2 className="related-title">{title}</h2>
        <div className="related-nav">
          <button type="button" className="related-nav-btn" aria-label="Previous related products">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button type="button" className="related-nav-btn" aria-label="Next related products">
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
      <div className="related-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
