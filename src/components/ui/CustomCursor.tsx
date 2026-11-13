import { useEffect, useRef } from 'react';

/**
 * Custom cursor that follows the mouse and grows on interactive elements.
 * Hidden on touch devices and when prefers-reduced-motion is set.
 * Uses mix-blend-mode: difference for visibility on any background.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const raf = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check pointer capability
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [role="button"], [data-preview], input, textarea, select, label')) {
        el.classList.add('is-link');
      }
    };

    const onOut = (e: MouseEvent) => {
      const t = e.relatedTarget as HTMLElement | null;
      if (!t || !t.closest?.('a, button, [role="button"], [data-preview], input, textarea, select, label')) {
        el.classList.remove('is-link');
      }
    };

    const tick = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.15);
      pos.current.y = lerp(pos.current.y, target.current.y, 0.15);
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return <div ref={ref} className="custom-cursor" aria-hidden />;
}
