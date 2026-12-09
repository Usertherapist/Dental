import { ReactNode, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export type MotionSpeed = 'smooth' | 'snappy' | 'slow';

let speedMultiplier = 1;

export function setMotionSpeed(speed: MotionSpeed) {
  speedMultiplier = speed === 'snappy' ? 0.65 : speed === 'slow' ? 1.85 : 1;
}

export function getDur(base: number) {
  return base * speedMultiplier;
}

/**
 * Wraps each mobile screen and runs buttery GSAP entrance & stagger animations
 * whenever `animKey` changes.
 */
export function ScreenStage({ animKey, children }: { animKey: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x: 16 },
        { opacity: 1, x: 0, duration: getDur(0.34), ease: 'power3.out', clearProps: 'transform' },
      );

      const cards = el.querySelectorAll(
        '.user-card, .home-tile, .timeline-mini, .blog-mini, .ai-banner, .vtl-row, .doc-row, .menu-row, .acc, .card, .bubble, .offer-card',
      );
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 16, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: getDur(0.42),
            stagger: Math.min(0.045, 0.28 / Math.max(cards.length, 1)) * speedMultiplier,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }

      const capsules = el.querySelectorAll('.cap-fill');
      if (capsules.length > 0) {
        gsap.fromTo(
          capsules,
          { scaleY: 0, opacity: 0, transformOrigin: 'bottom center' },
          {
            scaleY: 1,
            opacity: 1,
            duration: getDur(0.5),
            stagger: 0.04 * speedMultiplier,
            ease: 'back.out(1.25)',
            clearProps: 'transform',
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [animKey]);

  return (
    <div ref={ref} style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {children}
    </div>
  );
}
