'use client';

import Link from 'next/link';
import ScrollReveal from '@/app/components/ScrollReveal';

export default function HeroSection() {
  return (
    <section className="hero" id="hero-section">
      <ScrollReveal direction="up" duration={800}>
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
            <Link href="/products" className="btn btn-urgency">
              Start Shopping
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <a href="#categories-section" className="btn btn-ghost">
              View Categories
              <span className="material-symbols-outlined">grid_view</span>
            </a>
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
      </ScrollReveal>

      <ScrollReveal direction="right" delay={250} duration={900}>
        <div className="hero-animation" aria-label="Delivery rider mascot illustration">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-banner.png"
            alt="PushKart delivery boy riding bicycle — delivering promises every time"
            className="hero-animation-img"
            draggable={false}
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
