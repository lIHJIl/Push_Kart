import ProductCard from '@/components/products/ProductCard';
import products from '@/data/products.json';

export default function TrendingSection() {
  // Pick 4 trending products (mix of categories with good ratings)
  const trendingIds = ['aura-smartwatch-pro', 'sonicflow-headphones', 'artisan-ceramic-mug-set', 'lumina-modern-desk-lamp'];
  const trendingProducts = trendingIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  return (
    <section className="trending-section" id="trending-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Trending Now</h2>
          <p className="section-subtitle">Discover what everyone&apos;s loving this week.</p>
        </div>
      </div>

      <div className="trending-grid">
        {trendingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
