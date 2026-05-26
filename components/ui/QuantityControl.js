'use client';

export default function QuantityControl({ quantity = 1, onIncrement, onDecrement }) {
  return (
    <div className="quantity-control">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={onDecrement}
        disabled={quantity <= 1}
      >
        <span className="material-symbols-outlined">remove</span>
      </button>
      <span className="quantity-value">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={onIncrement}
      >
        <span className="material-symbols-outlined">add</span>
      </button>
    </div>
  );
}
