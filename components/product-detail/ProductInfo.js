'use client';

import { useState } from 'react';
import RatingStars from '@/components/ui/RatingStars';
import QuantityControl from '@/components/ui/QuantityControl';

export default function ProductInfo({ product }) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || null
  );
  const [quantity, setQuantity] = useState(1);

  const hasDiscount = product.originalPrice && product.discount > 0;

  return (
    <div className="product-info" id="product-info">
      <span className="product-info-category">{product.category}</span>

      <h1 className="product-info-title">{product.name}</h1>

      <div className="product-info-rating">
        <RatingStars rating={product.rating} reviewCount={0} />
        <span className="rating-value">{product.rating}</span>
        <span className="rating-separator">•</span>
        <span className="review-link">{product.reviewCount} Reviews</span>
      </div>

      {/* Price Block */}
      <div className="product-price-block">
        <span className="product-current-price">${product.price.toFixed(2)}</span>
        {hasDiscount && (
          <>
            <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
            <span className="product-save-badge">Save {product.discount}%</span>
          </>
        )}
      </div>

      {/* Color Selector */}
      {product.colors && product.colors.length > 0 && (
        <div className="product-color-selector">
          <p className="color-label">Color: <strong>{selectedColor}</strong></p>
          <div className="color-options">
            {product.colors.map((color) => (
              <button
                key={color.name}
                type="button"
                className={`color-circle ${selectedColor === color.name ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setSelectedColor(color.name)}
                aria-label={`Select color ${color.name}`}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantity + CTA Buttons */}
      <div className="product-actions">
        <QuantityControl
          quantity={quantity}
          onIncrement={() => setQuantity((q) => q + 1)}
          onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
        />
        <button type="button" className="btn btn-primary add-to-cart">
          <span className="material-symbols-outlined">shopping_cart</span>
          Add to Cart
        </button>
        <button type="button" className="btn btn-urgency buy-now">
          Buy Now
        </button>
      </div>
    </div>
  );
}
