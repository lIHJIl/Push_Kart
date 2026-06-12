import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-inner">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="PushKart Home">
            <img
              src="/logo-cart.png"
              alt="PushKart Cart"
              className="footer-logo-icon"
            />
            <img
              src="/logo-text.png"
              alt="PushKart Text"
              className="footer-logo-text"
            />
          </Link>
          <p className="footer-tagline">
            Delivering happiness to your doorstep, one package at a time. Fast, reliable, and always with a smile.
          </p>
          <div className="footer-social">
            <button type="button" aria-label="Share">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button type="button" aria-label="Email us">
              <span className="material-symbols-outlined">mail</span>
            </button>
          </div>
        </div>

        {/* Shop Column */}
        <div className="footer-column">
          <h4 className="footer-column-title">Shop</h4>
          <ul>
            <li><Link href="/products">All Categories</Link></li>
            <li><Link href="/products">Trending Now</Link></li>
            <li><Link href="/products">New Arrivals</Link></li>
            <li><Link href="/products">Special Offers</Link></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="footer-column">
          <h4 className="footer-column-title">Support</h4>
          <ul>
            <li><Link href="#">Track Order</Link></li>
            <li><Link href="#">Shipping Policy</Link></li>
            <li><Link href="#">Returns &amp; Refunds</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="footer-column">
          <h4 className="footer-column-title">Company</h4>
          <ul>
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <p>&copy; 2026 PushKart. All rights reserved.</p>
        <div className="footer-payment">
          <span className="payment-badge">VISA</span>
          <span className="payment-badge">MC</span>
          <span className="payment-badge">AMEX</span>
        </div>
      </div>
    </footer>
  );
}
