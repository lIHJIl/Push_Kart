'use client';

import { useCart } from '@/context/CartContext';

export default function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div
      className={`toast toast-${toast.type}`}
      key={toast.id}
      role="status"
      aria-live="polite"
    >
      <span className="material-symbols-outlined toast-icon">
        {toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'error' : 'info'}
      </span>
      <span className="toast-message">{toast.message}</span>
    </div>
  );
}
