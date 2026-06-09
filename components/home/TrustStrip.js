'use client';

import ScrollReveal from '@/app/components/ScrollReveal';

const trustItems = [
  {
    icon: 'local_shipping',
    title: 'Same-Day Delivery',
    description: 'Order before 2 PM and get your items delivered by evening.',
  },
  {
    icon: 'shield',
    title: 'Secure Shopping',
    description: 'Your data is protected with industry-leading encryption.',
  },
  {
    icon: 'assignment_return',
    title: 'Easy 30-Day Returns',
    description: 'Not satisfied? Return it easily within 30 days, no questions asked.',
  },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" id="trust-section">
      <div className="trust-items">
        {trustItems.map((item, index) => (
          <ScrollReveal key={index} direction="up" delay={index * 120} distance={30}>
            <article className="trust-item-card">
              <span className="material-symbols-outlined trust-icon">{item.icon}</span>
              <h3 className="trust-title">{item.title}</h3>
              <p className="trust-description">{item.description}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
