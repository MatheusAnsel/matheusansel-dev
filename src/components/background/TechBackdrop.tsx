import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useMotionPrefs';

/**
 * Fundo 3D (Three.js) que se transforma conforme o scroll. Puramente decorativo (aria-hidden,
 * sem eventos de ponteiro). O Three.js so e baixado depois que a pagina fica ociosa, e nao e
 * baixado se o navegador nao tem WebGL. Com "reduzir movimento" o fundo aparece PARADO (um unico
 * quadro, sem animacao): a preferencia e sobre movimento, nao sobre ocultar a decoracao.
 */
export function TechBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof WebGLRenderingContext === 'undefined') return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    const start = () => {
      import('./scene')
        .then((m) => {
          if (cancelled || !ref.current) return;
          const mobile = window.matchMedia('(max-width: 767px)').matches;
          dispose = m.createScene(ref.current, { mobile, still: reduced });
          setReady(true);
        })
        .catch(() => {
          // Sem WebGL ou falha ao carregar: o site funciona igual, so sem o fundo.
        });
    };

    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const handle = idle ? idle(start, { timeout: 2500 }) : window.setTimeout(start, 800);

    return () => {
      cancelled = true;
      if (idle) (window as Window & { cancelIdleCallback?: (h: number) => void }).cancelIdleCallback?.(handle);
      else clearTimeout(handle);
      dispose?.();
      setReady(false);
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-1000"
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
