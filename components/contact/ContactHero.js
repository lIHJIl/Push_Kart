export default function ContactHero() {
  return (
    <section className="contact-hero" id="contact-hero">
      <div className="contact-hero-content">
        <h1 className="contact-hero-title">Get in Touch</h1>
        <p className="contact-hero-description">
          We&apos;re here to help! Whether you have a question about an order, need assistance finding a product, or just want to say hi, our team is ready.
        </p>
      </div>
      <div className="contact-hero-logo" aria-hidden="true">
        <svg width="200" height="60" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(0, 5)">
            <circle cx="15" cy="40" r="8" fill="none" stroke="#1E2A4A" strokeWidth="3"/>
            <circle cx="45" cy="40" r="8" fill="none" stroke="#1E2A4A" strokeWidth="3"/>
            <path d="M15 40 L25 25 L45 25 L45 40" fill="none" stroke="#6495ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="22" y="12" width="18" height="15" rx="2" fill="#6495ED" stroke="#1E2A4A" strokeWidth="2"/>
            <text x="31" y="23" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="8" fill="white" textAnchor="middle">PK</text>
            <path d="M45 25 L50 20 L55 20" fill="none" stroke="#1E2A4A" strokeWidth="2" strokeLinecap="round"/>
          </g>
          <text x="65" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="28" fill="#1E2A4A">Push<tspan fill="#6495ED">Kart</tspan></text>
        </svg>
      </div>
    </section>
  );
}
