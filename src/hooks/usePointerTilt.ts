import { useEffect, useRef } from 'react';
import { useFinePointer } from './useMotionPrefs';
import { useLiteMode } from './useLiteMode';

/**
 * Inclina um elemento (via variaveis CSS --rx/--ry) conforme o cursor, sem re-render do React.
 * `scope` e um seletor de ancestral que define a area de escuta (ex.: a secao inteira).
 * Nao faz nada em telas de toque nem no modo leve.
 */
export function usePointerTilt<T extends HTMLElement>(max = 6, scope?: string) {
  const ref = useRef<T>(null);
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware
  const fine = useFinePointer();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !fine) return;
    const area = (scope ? el.closest<HTMLElement>(scope) : null) ?? el;
    let raf = 0;

    const set = (rx: number, ry: number) => {
      el.style.setProperty('--rx', rx.toFixed(2));
      el.style.setProperty('--ry', ry.toFixed(2));
    };
    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set(-y * max, x * max));
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      set(0, 0);
    };

    area.addEventListener('pointermove', onMove, { passive: true });
    area.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, [max, scope, reduced, fine]);

  return ref;
}
