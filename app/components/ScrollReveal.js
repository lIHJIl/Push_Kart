'use client';

/**
 * ScrollReveal — IntersectionObserver-based entrance animations
 * ─────────────────────────────────────────────────────────────
 * Wrap any element to animate it into view on scroll.
 * Uses only `transform` + `opacity` for GPU-composited,
 * layout-safe animations that won't cause CLS or jank.
 *
 * Props:
 *   direction  — 'up' | 'down' | 'left' | 'right'  (default: 'up')
 *   delay      — ms delay before animation starts     (default: 0)
 *   duration   — ms transition duration               (default: 700)
 *   distance   — px translation distance              (default: 40)
 *   once       — unobserve after first reveal         (default: true)
 *   threshold  — visibility ratio to trigger           (default: 0.15)
 *   className  — extra classes on wrapper
 *   as         — HTML tag for wrapper                  (default: 'div')
 *   children   — React children
 */

import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  distance = 40,
  once = true,
  threshold = 0.15,
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Respect prefers-reduced-motion */
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  /* Build CSS custom properties for the animation */
  const style = {
    '--sr-delay': `${delay}ms`,
    '--sr-duration': `${duration}ms`,
    '--sr-distance': `${distance}px`,
  };

  const dirClass = `sr-${direction}`;
  const visClass = isVisible ? 'sr-visible' : '';

  return (
    <Tag
      ref={ref}
      className={`sr-wrap ${dirClass} ${visClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}
