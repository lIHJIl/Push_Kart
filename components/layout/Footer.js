import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-inner">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="PushKart Home">
            <svg width="140" height="42" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <g transform="translate(0, 5)">
                <circle cx="15" cy="40" r="8" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
                <circle cx="45" cy="40" r="8" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
                <path d="M15 40 L25 25 L45 25 L45 40" fill="none" stroke="#6495ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="22" y="12" width="18" height="15" rx="2" fill="#6495ED" stroke="#FFFFFF" strokeWidth="2"/>
                <text x="31" y="23" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="8" fill="white" textAnchor="middle">PK</text>
                <path d="M45 25 L50 20 L55 20" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
              </g>
              <text x="65" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="28" fill="#FFFFFF">Push<tspan fill="#6495ED">Kart</tspan></text>
            </svg>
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
        <p>&copy; 2024 PushKart. All rights reserved.</p>
        <div className="footer-payment">
          <span className="payment-badge">VISA</span>
          <span className="payment-badge">MC</span>
          <span className="payment-badge">AMEX</span>
        </div>
      </div>
    </footer>
  );
}
