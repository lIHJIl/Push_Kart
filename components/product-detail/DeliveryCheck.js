'use client';

import { useState } from 'react';

export default function DeliveryCheck() {
  const [pincode, setPincode] = useState('');
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = () => {
    if (!pincode.trim() || pincode.length < 5) {
      setError('Please enter a valid pincode (5+ digits).');
      setChecked(false);
      return;
    }
    setError('');
    setChecked(true);
  };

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
          className={`delivery-input ${error ? 'input-error' : ''}`}
          aria-label="Enter delivery pincode"
          maxLength={6}
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ''));
            if (checked) setChecked(false);
            if (error) setError('');
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
        />
        <button type="button" className="btn btn-ghost delivery-check-btn" onClick={handleCheck}>
          Check
        </button>
      </div>
      {error && (
        <p className="delivery-error">
          <span className="material-symbols-outlined">error</span>
          {error}
        </p>
      )}
      {checked && !error && (
        <p className="delivery-estimate">
          <span className="material-symbols-outlined">check_circle</span>
          Usually delivers in 2–4 business days to {pincode}.
        </p>
      )}
    </div>
  );
}
