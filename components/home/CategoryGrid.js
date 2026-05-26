import Link from 'next/link';
import categories from '@/data/categories.json';

export default function CategoryGrid() {
  return (
    <section className="category-grid-section" id="categories-section">
      <div className="section-header">
        <h2 className="section-title">Shop by Category</h2>
        <Link href="/products" className="view-all-link">
          View All <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <article key={category.id} className="category-card">
            <Link href={`/products?category=${category.id}`}>
              <div className="category-icon">
                <span className="material-symbols-outlined">{category.icon}</span>
              </div>
              <p className="category-name">{category.name}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
