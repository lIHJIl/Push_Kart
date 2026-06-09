'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/categories', label: 'Categories' },
  { href: '#', label: 'Track Order' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar" id="main-navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="navbar-logo" aria-label="PushKart Home">
          <img
            src="/logo-cart.png"
            alt="PushKart Cart"
            className="navbar-logo-icon"
          />
          <img
            src="/logo-text.png"
            alt="PushKart Text"
            className="navbar-logo-text"
          />
        </Link>

        {/* Nav Links */}
        <ul className={`navbar-links ${isMenuOpen ? 'navbar-links-open' : ''}`} id="nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`navbar-link ${pathname === link.href ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar-actions">
          <Link href="/cart" className="navbar-action-btn" aria-label="Shopping cart">
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="cart-badge" aria-live="polite" role="status">
                {cartCount}
              </span>
            )}
          </Link>
          <button type="button" className="navbar-action-btn" aria-label="User account">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
          <button
            type="button"
            className="navbar-hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
