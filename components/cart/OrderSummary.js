'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function OrderSummary({ subtotal = 0, discount = 0, delivery = 0, total = 0, itemCount = 0 }) {
  const { applyPromo, promoCode, showToast } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = () => {
    if (!promoInput.trim()) {
      setPromoError('Please enter a promo code.');
      return;
    }
    const success = applyPromo(promoInput.trim());
    if (success) {
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "APP20".');
    }
  };

  const handleCheckout = () => {
    showToast('🚀 Checkout coming soon! Stay tuned.', 'info');
  };

  return (
    <div className="order-summary" id="order-summary">
      <h2 className="order-summary-title">Order Summary</h2>

      {/* Promo Code */}
      <div className="promo-code-row">
        <div className={`promo-input-group ${promoError ? 'promo-error' : ''} ${promoCode ? 'promo-success' : ''}`}>
          <span className="material-symbols-outlined">sell</span>
          <input
            type="text"
            placeholder="PROMO CODE"
            className="promo-input"
            aria-label="Enter promo code"
            value={promoCode || promoInput}
            onChange={(e) => {
              setPromoInput(e.target.value.toUpperCase());
              setPromoError('');
            }}
            disabled={!!promoCode}
          />
        </div>
        <button
          type="button"
          className="btn btn-primary promo-apply-btn"
          onClick={handleApplyPromo}
          disabled={!!promoCode}
        >
          {promoCode ? '✓ Applied' : 'Apply'}
        </button>
      </div>
      {promoError && <p className="promo-error-text">{promoError}</p>}

      {/* Line Items */}
      <div className="order-lines">
        <div className="order-line">
          <span>Subtotal ({itemCount} items)</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="order-line discount-line">
          <span>Discount</span>
          <span className="discount-value">-₹{discount.toFixed(2)}</span>
        </div>
        <div className="order-line">
          <span>
            Delivery
            <span className="material-symbols-outlined info-icon">info</span>
          </span>
          <span>{delivery === 0 ? 'FREE' : `₹${delivery.toFixed(2)}`}</span>
        </div>
      </div>

      {/* Total */}
      <div className="order-total">
        <span className="total-label">Total</span>
        <span className="total-value">₹{total.toFixed(2)}</span>
      </div>

      {/* Checkout Button */}
      <button type="button" className="btn btn-urgency checkout-btn" onClick={handleCheckout}>
        Proceed to Checkout
        <span className="material-symbols-outlined">arrow_forward</span>
      </button>

      {/* Security Note */}
      <p className="security-note">
        <span className="material-symbols-outlined">lock</span>
        Secure encrypted checkout
      </p>
    </div>
  );
}
