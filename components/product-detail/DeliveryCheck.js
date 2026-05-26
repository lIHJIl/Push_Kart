export default function DeliveryCheck() {
  return (
    <div className="delivery-check" id="delivery-check">
      <div className="delivery-header">
        <span className="material-symbols-outlined">local_shipping</span>
        <h4>Delivery Options</h4>
      </div>
      <div className="delivery-form">
        <input
          type="text"
          placeholder="Enter Pincode"
          className="delivery-input"
          aria-label="Enter delivery pincode"
          maxLength={6}
        />
        <button type="button" className="btn btn-ghost delivery-check-btn">
          Check
        </button>
      </div>
      <p className="delivery-estimate">
        <span className="material-symbols-outlined">check_circle</span>
        Usually delivers in 2–4 business days.
      </p>
    </div>
  );
}
