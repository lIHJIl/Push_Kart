'use client';

import { useState } from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import RatingStars from '@/components/ui/RatingStars';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const hasDiscount = product.originalPrice && product.discount > 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors?.[0]?.name || null;
    addToCart(product, 1, defaultColor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((prev) => !prev);
  };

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
            className={`wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            onClick={handleWishlistToggle}
          >
            <span className="material-symbols-outlined">
              {wishlisted ? 'favorite' : 'favorite_border'}
            </span>
          </button>
        </div>

        <div className="product-card-body">
          <span className="product-card-category">{product.subcategory || product.category}</span>

          <h3 className="product-card-title">{product.name}</h3>

          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />

          <div className="product-card-price-row">
            <div className="product-card-prices">
              <span className="product-card-price">₹{product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="product-card-original-price">
                  ₹{product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <button
              type="button"
              className={`add-to-cart-btn ${justAdded ? 'added' : ''}`}
              aria-label={justAdded ? `${product.name} added to cart` : `Add ${product.name} to cart`}
              onClick={handleAddToCart}
            >
              <span className="material-symbols-outlined">
                {justAdded ? 'check' : 'add_shopping_cart'}
              </span>
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
