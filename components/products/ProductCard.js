'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import RatingStars from '@/components/ui/RatingStars';

export default function ProductCard({ product }) {
  const hasDiscount = product.originalPrice && product.discount > 0;

  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} className="product-card-link">
        <div className="product-card-image">
          <img
            src={product.image}
            alt={product.name}
            width={280}
            height={280}
          />
          {product.badge && (
            <Badge text={product.badge} variant={product.badge.toLowerCase().replace(' ', '-')} />
          )}
          <button
            type="button"
            className="wishlist-btn"
            aria-label={`Add ${product.name} to wishlist`}
            onClick={(e) => e.preventDefault()}
          >
            <span className="material-symbols-outlined">favorite_border</span>
          </button>
        </div>

        <div className="product-card-body">
          <span className="product-card-category">{product.subcategory || product.category}</span>

          <h3 className="product-card-title">{product.name}</h3>

          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />

          <div className="product-card-price-row">
            <div className="product-card-prices">
              <span className="product-card-price">${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="product-card-original-price">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <button
              type="button"
              className="add-to-cart-btn"
              aria-label={`Add ${product.name} to cart`}
              onClick={(e) => e.preventDefault()}
            >
              <span className="material-symbols-outlined">add_shopping_cart</span>
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
