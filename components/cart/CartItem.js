'use client';

import { useState } from 'react';
import QuantityControl from '@/components/ui/QuantityControl';
import { useCart } from '@/context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const { product, quantity, selectedColor } = item;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      removeFromCart(product.id, selectedColor);
    }, 300);
  };

  const variantText = selectedColor ? `Color: ${selectedColor}` : '';

  return (
    <article
      className={`cart-item ${isRemoving ? 'cart-item-removing' : ''}`}
      id={`cart-item-${product.id}`}
    >
      <div className="cart-item-image">
        <img
          src={product.image}
          alt={product.name}
          width={120}
          height={120}
        />
      </div>

      <div className="cart-item-details">
        <div className="cart-item-header">
          <div>
            <h3 className="cart-item-name">{product.name}</h3>
            {variantText && (
              <p className="cart-item-variant">{variantText}</p>
            )}
          </div>
          <button
            type="button"
            className="cart-item-delete"
            aria-label={`Remove ${product.name} from cart`}
            onClick={handleRemove}
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>

        <div className="cart-item-bottom">
          <QuantityControl
            quantity={quantity}
            onIncrement={() => updateQuantity(product.id, quantity + 1, selectedColor)}
            onDecrement={() => updateQuantity(product.id, quantity - 1, selectedColor)}
          />
          <div className="cart-item-price">
            <span className="cart-item-total">₹{(product.price * quantity).toFixed(2)}</span>
            {hasDiscount && quantity > 1 && (
              <span className="cart-item-original">₹{(product.originalPrice * quantity).toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
