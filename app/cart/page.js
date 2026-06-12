'use client';

import Link from 'next/link';
import CartItem from '@/components/cart/CartItem';
import OrderSummary from '@/components/cart/OrderSummary';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cartItems, subtotal, discount, delivery, total, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page fade-in-up">
        <div className="cart-empty" id="cart-empty">
          <div className="cart-empty-illustration">
            <svg width="200" height="160" viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <g transform="translate(50, 20)">
                <circle cx="15" cy="110" r="10" fill="none" stroke="#c2c6d3" strokeWidth="3"/>
                <circle cx="55" cy="110" r="10" fill="none" stroke="#c2c6d3" strokeWidth="3"/>
                <path d="M15 110 L30 80 L70 80 L70 110" fill="none" stroke="#6495ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="26" y="55" width="26" height="28" rx="4" fill="#F4F7FF" stroke="#c2c6d3" strokeWidth="2"/>
                <text x="39" y="74" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="12" fill="#c2c6d3" textAnchor="middle">?</text>
                <path d="M50 30 Q60 10 70 30" fill="none" stroke="#ED9564" strokeWidth="2" strokeLinecap="round" strokeDasharray="4,4"/>
              </g>
            </svg>
          </div>
          <h2 className="headline-md cart-empty-title">Your cart is empty</h2>
          <p className="body-md cart-empty-subtitle">
            Looks like you haven't added anything yet. Start exploring!
          </p>
          <Link href="/products" className="btn-urgency cart-empty-cta">
            <span className="material-symbols-outlined">storefront</span>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page fade-in-up">
      <div className="cart-header">
        <h1 className="cart-title">
          Your Cart <span className="cart-count">({cartCount} items)</span>
        </h1>
        <Link href="/products" className="continue-shopping">
          <span className="material-symbols-outlined">arrow_back</span>
          Continue Shopping
        </Link>
      </div>

      <div className="cart-layout">
        <div className="cart-items-scrollable">
          {cartItems.map((item) => (
            <CartItem
              key={`${item.product.id}-${item.selectedColor}`}
              item={item}
            />
          ))}
        </div>

        <OrderSummary
          subtotal={subtotal}
          discount={discount}
          delivery={delivery}
          total={total}
          itemCount={cartCount}
        />
      </div>
    </div>
  );
}
