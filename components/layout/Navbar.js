'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/products', label: 'Categories' },
  { href: '#', label: 'Track Order' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="navbar" id="main-navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="navbar-logo" aria-label="PushKart Home">
          <svg width="160" height="48" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g id="logo-icon" transform="translate(0, 5)">
              <circle cx="15" cy="40" r="8" fill="none" stroke="#1E2A4A" strokeWidth="3"/>
              <circle cx="45" cy="40" r="8" fill="none" stroke="#1E2A4A" strokeWidth="3"/>
              <path d="M15 40 L25 25 L45 25 L45 40" fill="none" stroke="#6495ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="22" y="12" width="18" height="15" rx="2" fill="#6495ED" stroke="#1E2A4A" strokeWidth="2"/>
              <text x="31" y="23" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="8" fill="white" textAnchor="middle">PK</text>
              <path d="M45 25 L50 20 L55 20" fill="none" stroke="#1E2A4A" strokeWidth="2" strokeLinecap="round"/>
            </g>
            <text x="65" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="28" fill="#1E2A4A">Push<tspan fill="#6495ED">Kart</tspan></text>
          </svg>
        </Link>

        {/* Nav Links */}
        <ul className="navbar-links" id="nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`navbar-link ${pathname === link.href ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar-actions">
          <button type="button" className="navbar-action-btn" aria-label="Shopping cart">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="cart-badge" aria-live="polite">0</span>
          </button>
          <button type="button" className="navbar-action-btn" aria-label="User account">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
          <button
            type="button"
            className="navbar-hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
