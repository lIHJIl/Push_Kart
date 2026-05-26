export default function HeroSection() {
  return (
    <section className="hero" id="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Your Favourite Stuff,{' '}
          Delivered To Your{' '}
          <span className="hero-highlight">Door.</span>
        </h1>
        <p className="hero-subtitle">
          Shop from thousands of products across daily essentials, electronics, and fashion. Fast, reliable delivery with a smile.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-urgency">
            Start Shopping
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button type="button" className="btn btn-ghost">
            View Categories
            <span className="material-symbols-outlined">grid_view</span>
          </button>
        </div>
        <div className="hero-trust">
          <div className="trust-item">
            <span className="material-symbols-outlined">verified_user</span>
            <span>Secure Payments</span>
          </div>
          <div className="trust-item">
            <span className="material-symbols-outlined">local_shipping</span>
            <span>Fast Delivery</span>
          </div>
          <div className="trust-item">
            <span className="material-symbols-outlined">star</span>
            <span>Top Rated</span>
          </div>
        </div>
      </div>

      <div className="hero-animation" aria-label="Delivery rider mascot illustration">
        <svg width="520" height="420" viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Background Elements */}
          <g id="warehouse-bg">
            <rect width="520" height="420" fill="#FFFFFF"/>
            <rect x="50" y="100" width="100" height="200" fill="#F4F7FF" stroke="#6495ED" strokeWidth="0.5"/>
            <line x1="0" y1="350" x2="520" y2="350" stroke="#8A96B0" strokeWidth="1"/>
          </g>

          {/* Mascot + Bike */}
          <g id="rider-group" transform="translate(260, 280)">
            {/* Motorcycle */}
            <g id="bike">
              <circle cx="-30" cy="70" r="15" fill="none" stroke="#1E2A4A" strokeWidth="4"/>
              <circle cx="30" cy="70" r="15" fill="none" stroke="#1E2A4A" strokeWidth="4"/>
              <path d="M-30 70 L-10 30 L30 30 L30 70" fill="#1E2A4A" stroke="#1E2A4A" strokeWidth="4"/>
              <path d="M-10 30 L20 10 L40 10" fill="none" stroke="#6495ED" strokeWidth="4" strokeLinecap="round"/>
            </g>
            {/* Rider */}
            <g id="rider">
              <circle cx="0" cy="0" r="12" fill="#F5CBA7" stroke="#1E2A4A" strokeWidth="3"/>
              <path d="M-10 0 A12 12 0 0 1 10 0" fill="#6495ED" stroke="#1E2A4A" strokeWidth="3"/>
              <rect x="-15" y="12" width="30" height="35" rx="5" fill="#6495ED" stroke="#1E2A4A" strokeWidth="3"/>
            </g>
            {/* Delivery Box */}
            <g id="box" transform="translate(-25, 15)">
              <rect width="35" height="35" rx="4" fill="#6495ED" stroke="#1E2A4A" strokeWidth="3"/>
              <text x="17.5" y="22" fontFamily="Plus Jakarta Sans" fontWeight="bold" fontSize="6" fill="white" textAnchor="middle">PushKart</text>
            </g>
          </g>

          <text x="260" y="210" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fill="#737783" textAnchor="middle">[Interactive Scroll Animation Area]</text>
        </svg>
      </div>
    </section>
  );
}
