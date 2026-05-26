export default function OrderSummary({ subtotal = 0, discount = 0, delivery = 0, total = 0, itemCount = 0 }) {
  return (
    <div className="order-summary" id="order-summary">
      <h2 className="order-summary-title">Order Summary</h2>

      {/* Promo Code */}
      <div className="promo-code-row">
        <div className="promo-input-group">
          <span className="material-symbols-outlined">sell</span>
          <input
            type="text"
            placeholder="PROMO CODE"
            className="promo-input"
            aria-label="Enter promo code"
          />
        </div>
        <button type="button" className="btn btn-primary promo-apply-btn">
          Apply
        </button>
      </div>

      {/* Line Items */}
      <div className="order-lines">
        <div className="order-line">
          <span>Subtotal ({itemCount} items)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="order-line discount-line">
          <span>Discount</span>
          <span className="discount-value">-${discount.toFixed(2)}</span>
        </div>
        <div className="order-line">
          <span>
            Delivery
            <span className="material-symbols-outlined info-icon">info</span>
          </span>
          <span>${delivery.toFixed(2)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="order-total">
        <span className="total-label">Total</span>
        <span className="total-value">${total.toFixed(2)}</span>
      </div>

      {/* Checkout Button */}
      <button type="button" className="btn btn-urgency checkout-btn">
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
