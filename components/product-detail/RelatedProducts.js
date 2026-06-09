'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/products/ProductCard';

export default function RelatedProducts({ products = [], title = 'Customers Also Bought' }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  const visibleProducts = useMemo(() => {
    if (products.length <= visibleCount) return products;
    return products.slice(startIndex, startIndex + visibleCount);
  }, [products, startIndex]);

  const canPrev = startIndex > 0;
  const canNext = startIndex + visibleCount < products.length;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(products.length - visibleCount, prev + 1));
  };

  return (
    <section className="related-products" id="related-products">
      <div className="related-header">
        <h2 className="related-title">{title}</h2>
        <div className="related-nav">
          <button
            type="button"
            className="related-nav-btn"
            aria-label="Previous related products"
            onClick={handlePrev}
            disabled={!canPrev}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button
            type="button"
            className="related-nav-btn"
            aria-label="Next related products"
            onClick={handleNext}
            disabled={!canNext}
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
      <div className="related-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
