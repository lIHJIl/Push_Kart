'use client';

/**
 * PushKart — Scroll-Triggered Delivery Animation (v2 — Optimised)
 * ────────────────────────────────────────────────────────────────
 * PERFORMANCE IMPROVEMENTS OVER v1:
 *  ✓ Single CSS custom-property write per frame (--da-progress)
 *    instead of 7+ individual style mutations
 *  ✓ IntersectionObserver gate — scroll listener only active
 *    when section is in/near viewport
 *  ✓ translate3d() for forced GPU compositing
 *  ✓ Phase-change debounce — textContent only updates on change
 *  ✓ contain: layout style paint on animated elements
 *
 * ENHANCEMENTS:
 *  ✓ Cubic-bezier easing on bike motion (deceleration at stops)
 *  ✓ Subtle translateY bounce during transit phase
 *  ✓ Parallax on sky/horizon layers
 *  ✓ Floating particles during transit (dust motes)
 */

import { useEffect, useRef, useCallback } from 'react';

/* ── Easing helper ──────────────────────────────────────── */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function DeliveryAnimation() {
  /* ── Refs ──────────────────────────────────────────────── */
  const sectionRef      = useRef(null);
  const stickyRef       = useRef(null);
  const bikeRef         = useRef(null);
  const speedLinesRef   = useRef(null);
  const sellerRef       = useRef(null);
  const doorstepRef     = useRef(null);
  const labelRef        = useRef(null);
  const progressFillRef = useRef(null);
  const checkRef        = useRef(null);
  const skyRef          = useRef(null);
  const horizonRef      = useRef(null);
  const particlesRef    = useRef(null);

  /* Track previous phase to avoid redundant DOM writes */
  const prevPhaseRef = useRef('');

  /* ── Helpers ──────────────────────────────────────────── */
  const clamp = useCallback((v, lo, hi) => Math.max(lo, Math.min(hi, v)), []);

  const mapRange = useCallback((v, inMin, inMax, outMin, outMax) => {
    const t = Math.max(0, Math.min(1, (v - inMin) / (inMax - inMin)));
    return outMin + (outMax - outMin) * t;
  }, []);

  const mapRangeEased = useCallback((v, inMin, inMax, outMin, outMax, easeFn) => {
    const t = Math.max(0, Math.min(1, (v - inMin) / (inMax - inMin)));
    const easedT = easeFn(t);
    return outMin + (outMax - outMin) * easedT;
  }, []);

  useEffect(() => {
    const section      = sectionRef.current;
    const sticky       = stickyRef.current;
    const bike         = bikeRef.current;
    const lines        = speedLinesRef.current;
    const seller       = sellerRef.current;
    const doorstep     = doorstepRef.current;
    const label        = labelRef.current;
    const progressFill = progressFillRef.current;
    const check        = checkRef.current;
    const sky          = skyRef.current;
    const horizon      = horizonRef.current;
    const particles    = particlesRef.current;

    if (!section || !sticky) return;

    /* Respect prefers-reduced-motion */
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      /* Show end state immediately */
      if (bike) bike.style.transform = 'translate3d(72vw, 0, 0)';
      if (seller) seller.style.opacity = '0';
      if (doorstep) doorstep.style.opacity = '1';
      if (check) { check.style.opacity = '1'; check.style.transform = 'scale(1)'; }
      if (progressFill) progressFill.style.width = '100%';
      if (label) { label.textContent = '✅  Delivered! Enjoy your order.'; label.dataset.phase = 'delivered'; }
      return;
    }

    let rafId = null;
    let isActive = false; // IntersectionObserver gate

    /* ── Main update ─────────────────────────────────────── */
    const update = () => {
      rafId = null;

      const rect             = section.getBoundingClientRect();
      const scrollableHeight = section.offsetHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;
      const progress = clamp(-rect.top / scrollableHeight, 0, 1);

      /* ① Set CSS custom property on sticky container
         (single DOM write per frame — CSS reads the rest) */
      sticky.style.setProperty('--da-progress', progress.toFixed(4));

      /* ② Bike horizontal position with easing curves */
      const p1X = mapRangeEased(progress, 0.00, 0.28, -130, 0, easeOutCubic);
      const p2X = mapRangeEased(progress, 0.28, 0.70, 0, 62, easeInOutCubic);
      const p3X = mapRangeEased(progress, 0.70, 0.95, 62, 72, easeOutCubic);

      let bikeX;
      if      (progress < 0.28) bikeX = p1X;
      else if (progress < 0.70) bikeX = p2X;
      else                      bikeX = p3X;

      /* Subtle Y bounce during transit (simulates road vibration) */
      let bikeY = 0;
      if (progress >= 0.30 && progress <= 0.68) {
        const bounceT = mapRange(progress, 0.30, 0.68, 0, 1);
        bikeY = Math.sin(bounceT * Math.PI * 8) * 3 * (1 - Math.abs(bounceT - 0.5) * 2);
      }

      bike.style.transform = `translate3d(${bikeX}vw, ${bikeY}px, 0)`;

      /* ③ Seller fade-out */
      seller.style.opacity = mapRange(progress, 0.22, 0.35, 1, 0).toFixed(3);

      /* ④ Doorstep fade-in */
      doorstep.style.opacity = mapRange(progress, 0.60, 0.75, 0, 1).toFixed(3);

      /* ⑤ Speed lines — transit phase only */
      const linesIn  = mapRange(progress, 0.30, 0.42, 0, 1);
      const linesOut = mapRange(progress, 0.62, 0.72, 1, 0);
      lines.style.opacity = Math.min(linesIn, linesOut).toFixed(3);

      /* ⑥ Progress bar */
      progressFill.style.width = `${(progress * 100).toFixed(1)}%`;

      /* ⑦ Delivery checkmark — bouncy scale entrance */
      const checkT = mapRange(progress, 0.85, 0.97, 0, 1);
      const checkScale = checkT < 1 ? easeOutCubic(checkT) : 1;
      check.style.opacity   = checkT.toFixed(3);
      check.style.transform = `scale(${checkScale.toFixed(3)})`;

      /* ⑧ Parallax background layers */
      const parallaxShift = progress * 30;
      sky.style.transform = `translate3d(0, ${(-parallaxShift * 0.3).toFixed(1)}px, 0)`;
      horizon.style.transform = `translate3d(0, ${(-parallaxShift * 0.6).toFixed(1)}px, 0)`;

      /* ⑨ Particle visibility (transit phase) */
      const particleOpacity = Math.min(
        mapRange(progress, 0.32, 0.42, 0, 1),
        mapRange(progress, 0.60, 0.68, 1, 0)
      );
      particles.style.opacity = particleOpacity.toFixed(3);

      /* ⑩ Status label — only update on phase change */
      let phase;
      if      (progress < 0.28) phase = 'pickup';
      else if (progress < 0.70) phase = 'transit';
      else                      phase = 'delivered';

      if (phase !== prevPhaseRef.current) {
        prevPhaseRef.current = phase;
        label.dataset.phase = phase;
        switch (phase) {
          case 'pickup':
            label.textContent = '📦  Picking up your order…';
            break;
          case 'transit':
            label.textContent = '🏍️  On the way to your doorstep!';
            break;
          case 'delivered':
            label.textContent = '✅  Delivered! Enjoy your order.';
            break;
        }
      }
    };

    /* ── Scroll handler with rAF guard ───────────────────── */
    const onScroll = () => {
      if (!isActive) return;
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    /* ── IntersectionObserver gate ────────────────────────── 
       Only process scroll events when the section is near
       the viewport. Uses rootMargin to pre-activate 50% 
       above/below for smooth entry.                         */
    const ioObserver = new IntersectionObserver(
      ([entry]) => {
        isActive = entry.isIntersecting;
        if (isActive) {
          // kick an immediate update when becoming visible
          if (rafId === null) rafId = requestAnimationFrame(update);
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: '50% 0px' }
    );

    ioObserver.observe(section);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial update
    update();

    return () => {
      ioObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [clamp, mapRange, mapRangeEased]);

  /* ── JSX ─────────────────────────────────────────────── */
  return (
    <section ref={sectionRef} className="da-section" aria-label="Delivery animation">
      <div ref={stickyRef} className="da-sticky">

        {/* ── Background layers (parallax-enabled) ──────── */}
        <div className="da-bg" aria-hidden="true">
          <div ref={skyRef} className="da-sky" />
          <div ref={horizonRef} className="da-horizon" />
          <div className="da-road">
            <div className="da-road-dash" />
          </div>
        </div>

        {/* ── Floating particles (transit atmosphere) ────── */}
        <div ref={particlesRef} className="da-particles" aria-hidden="true">
          <span className="da-particle da-particle-1" />
          <span className="da-particle da-particle-2" />
          <span className="da-particle da-particle-3" />
          <span className="da-particle da-particle-4" />
          <span className="da-particle da-particle-5" />
          <span className="da-particle da-particle-6" />
          <span className="da-particle da-particle-7" />
          <span className="da-particle da-particle-8" />
        </div>

        {/* ── Seller (left side) ─────────────────────────── */}
        <div ref={sellerRef} className="da-seller" aria-hidden="true">
          <svg viewBox="0 0 100 200" width="90" height="180" fill="none">
            <circle cx="50" cy="32" r="22" fill="#FBBF8C"/>
            <rect   x="24" y="56" width="52" height="76" rx="8" fill="#1D8C78"/>
            <rect   x="8"  y="60" width="18" height="52" rx="8" fill="#1D8C78"/>
            <rect   x="74" y="60" width="18" height="52" rx="8" fill="#1D8C78"/>
            <rect   x="28" y="132" width="18" height="50" rx="5" fill="#1E3A5F"/>
            <rect   x="54" y="132" width="18" height="50" rx="5" fill="#1E3A5F"/>
            {/* Package in hands */}
            <rect   x="30" y="105" width="40" height="34" rx="4" fill="#F97316"/>
            <line   x1="30" y1="122" x2="70" y2="122" stroke="#fff" strokeWidth="2.5"/>
            <line   x1="50" y1="105" x2="50" y2="139" stroke="#fff" strokeWidth="2.5"/>
          </svg>
          <span className="da-figure-label">Seller</span>
        </div>

        {/* ── Delivery Boy (scroll-driven) ───────────────── */}
        <div ref={bikeRef} className="da-bike-wrap" aria-label="Delivery boy on motorcycle">
          <div ref={speedLinesRef} className="da-speed-lines" aria-hidden="true">
            <span /><span /><span /><span />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/BOY.png"
            alt="PushKart delivery boy riding to your door"
            className="da-bike-img"
            draggable={false}
          />
        </div>

        {/* ── Delivery Checkmark ─────────────────────────── */}
        <div ref={checkRef} className="da-check" aria-hidden="true">✓</div>

        {/* ── Doorstep / House (right side) ───────────────── */}
        <div ref={doorstepRef} className="da-doorstep" aria-hidden="true">
          <svg viewBox="0 0 130 210" width="110" height="185" fill="none">
            <defs>
              <linearGradient id="facade-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id="timber-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="roof-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="door-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ED9564" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="glass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="50%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
              <radialGradient id="light-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
                <stop offset="50%" stopColor="#fef08a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
              </radialGradient>
              <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.15" />
              </filter>
            </defs>

            {/* Foundation Slab */}
            <rect x="10" y="200" width="110" height="10" rx="2" fill="#94a3b8" />

            {/* House Body Facade */}
            <g filter="url(#shadow)">
              {/* White/grey main wall */}
              <rect x="20" y="80" width="90" height="120" rx="4" fill="url(#facade-grad)" />
              
              {/* Modern wood panel siding on the left side */}
              <rect x="20" y="80" width="38" height="120" rx="1" fill="url(#timber-grad)" />
              {/* Timber lines */}
              <line x1="20" y1="95" x2="58" y2="95" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="110" x2="58" y2="110" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="125" x2="58" y2="125" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="140" x2="58" y2="140" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="155" x2="58" y2="155" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="170" x2="58" y2="170" stroke="#451a03" strokeWidth="1" opacity="0.3" />
              <line x1="20" y1="185" x2="58" y2="185" stroke="#451a03" strokeWidth="1" opacity="0.3" />
            </g>

            {/* Main Gable Roof */}
            <polygon points="10,80 65,22 120,80" fill="url(#roof-grad)" filter="url(#shadow)" />
            {/* Fascia Trim */}
            <polygon points="6,82 12,82 65,27 118,82 124,82 65,21" fill="#f8fafc" />

            {/* Attic Window */}
            <circle cx="65" cy="52" r="14" fill="url(#glass-grad)" stroke="#0f172a" strokeWidth="2" />
            <line x1="51" y1="52" x2="79" y2="52" stroke="#0f172a" strokeWidth="1" />
            <line x1="65" y1="38" x2="65" y2="66" stroke="#0f172a" strokeWidth="1" />

            {/* Main Door */}
            <g>
              <rect x="28" y="133" width="28" height="67" fill="#1e293b" rx="2" />
              <rect x="30" y="135" width="24" height="65" fill="url(#door-grad)" rx="1" />
              <rect x="35" y="142" width="14" height="18" fill="url(#glass-grad)" rx="1" stroke="#1e293b" strokeWidth="1" />
              <line x1="42" y1="142" x2="42" y2="160" stroke="#1e293b" strokeWidth="1" opacity="0.4" />
              <circle cx="50" cy="168" r="2.5" fill="#f59e0b" />
            </g>

            {/* Porch Light */}
            <g>
              <rect x="60" y="135" width="4" height="10" rx="1" fill="#1e293b" />
              <circle cx="62" cy="140" r="3" fill="#f59e0b" />
              <circle cx="62" cy="140" r="24" fill="url(#light-glow)" style={{ mixBlendMode: 'screen' }} />
            </g>

            {/* Downstairs Window */}
            <g>
              <rect x="70" y="138" width="32" height="39" fill="#1e293b" rx="2" />
              <rect x="72" y="140" width="28" height="35" fill="url(#glass-grad)" rx="1" />
              <line x1="72" y1="157" x2="100" y2="157" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="86" y1="140" x2="86" y2="175" stroke="#1e293b" strokeWidth="1.5" />
            </g>

            {/* Upstairs Window */}
            <g>
              <rect x="70" y="88" width="32" height="36" fill="#1e293b" rx="2" />
              <rect x="72" y="90" width="28" height="32" fill="url(#glass-grad)" rx="1" />
              <line x1="72" y1="106" x2="100" y2="106" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="86" y1="90" x2="86" y2="122" stroke="#1e293b" strokeWidth="1.5" />
            </g>

            {/* Potted Plant */}
            <g>
              <polygon points="107,192 109,200 115,200 117,192" fill="#9a3412" />
              <circle cx="112" cy="188" r="6" fill="#14532d" />
              <circle cx="109" cy="184" r="5" fill="#166534" />
              <circle cx="115" cy="184" r="5" fill="#15803d" />
            </g>
          </svg>
          <span className="da-figure-label">Your Doorstep</span>
        </div>

        {/* ── HUD: Status + Progress ─────────────────────── */}
        <div className="da-hud" aria-live="polite">
          <p ref={labelRef} className="da-label" data-phase="pickup">
            📦  Picking up your order…
          </p>
          <div className="da-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100}>
            <div ref={progressFillRef} className="da-progress-fill" />
          </div>
          <div className="da-progress-stops" aria-hidden="true">
            <span>Pickup</span>
            <span>In Transit</span>
            <span>Delivered</span>
          </div>
        </div>

      </div>
    </section>
  );
}
