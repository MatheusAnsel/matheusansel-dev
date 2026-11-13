import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';

/**
 * Smooth scroll wrapper using Lenis. Respects prefers-reduced-motion and lite mode.
 * Integrates with native anchor scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Skip smooth scroll if reduced motion or lite mode
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.dataset.perf === 'lite';
    if (prefersReduced || isLite) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Handle anchor clicks
    const handleAnchor = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -80 });
    };

    document.addEventListener('click', handleAnchor);

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      document.removeEventListener('click', handleAnchor);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
