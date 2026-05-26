export default function PromoSection() {
  return (
    <section className="promo-section" id="promo-section">
      <div className="promo-card">
        <div className="promo-content">
          <span className="promo-badge">WEEKEND SPECIAL</span>
          <h2 className="promo-title">Get 20% Off Your First App Order</h2>
          <p className="promo-description">
            Download the PushKart app and use code APP20 at checkout for instant savings.
          </p>
          <button type="button" className="btn btn-urgency promo-cta">
            Grab the Deal
          </button>
        </div>
        <div className="promo-logo" aria-hidden="true">
          <svg width="200" height="60" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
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
        </div>
      </div>
    </section>
  );
}
