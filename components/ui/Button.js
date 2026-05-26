'use client';

export default function Button({ children, variant = 'primary', icon, type = 'button', onClick, className = '' }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
    >
      {icon && <span className="material-symbols-outlined btn-icon">{icon}</span>}
      {children}
    </button>
  );
}
