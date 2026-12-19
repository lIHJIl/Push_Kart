'use client';

import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';
import products from '@/data/products.json';
import ScrollReveal from '@/app/components/ScrollReveal';

export default function TrendingSection() {
  // Pick 4 trending products (mix of categories with good ratings)
  const trendingIds = ['aura-smartwatch-pro', 'sonicflow-headphones', 'artisan-ceramic-mug-set', 'lumina-modern-desk-lamp'];
  const trendingProducts = trendingIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  return (
    <section className="trending-section" id="trending-section">
      <ScrollReveal direction="up">
        <div className="section-header">
          <div>
            <h2 className="section-title">Trending Now</h2>
            <p className="section-subtitle">Discover what everyone&apos;s loving this week.</p>
          </div>
          <Link href="/products" className="view-all-link">
            View All <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </ScrollReveal>

      <div className="trending-grid">
        {trendingProducts.map((product, index) => (
          <ScrollReveal key={product.id} direction="up" delay={index * 100} distance={35}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
