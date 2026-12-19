'use client';

import { useCart } from '@/context/CartContext';
import ScrollReveal from '@/app/components/ScrollReveal';

export default function PromoSection() {
  const { applyPromo, promoCode, showToast } = useCart();

  const handleGrabDeal = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText('APP20').catch(() => {});
    }
    if (promoCode === 'APP20') {
      showToast('Promo code APP20 is already applied to your cart!', 'info');
      return;
    }
    applyPromo('APP20');
  };

  return (
    <section className="promo-section" id="promo-section">
      <ScrollReveal direction="up" distance={50} duration={800}>
        <div className="promo-card">
          <div className="promo-content">
            <span className="promo-badge">WEEKEND SPECIAL</span>
            <h2 className="promo-title">Get ₹4,000 Off With Code APP20</h2>
            <p className="promo-description">
              Apply code <strong>APP20</strong> at checkout for instant savings on your order.
            </p>
            <button
              type="button"
              className="btn btn-urgency promo-cta"
              onClick={handleGrabDeal}
            >
              {promoCode === 'APP20' ? 'APP20 Applied' : 'Apply Code APP20'}
              <span className="material-symbols-outlined">
                {promoCode === 'APP20' ? 'check_circle' : 'content_copy'}
              </span>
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
