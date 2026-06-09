'use client';

import ScrollReveal from '@/app/components/ScrollReveal';

export default function PromoSection() {
  return (
    <section className="promo-section" id="promo-section">
      <ScrollReveal direction="up" distance={50} duration={800}>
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
            <img
              src="/logo.png"
              alt="PushKart"
              width={200}
              height={120}
              className="promo-logo-img"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
