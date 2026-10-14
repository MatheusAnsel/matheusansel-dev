import { useEffect, useRef, useState } from 'react';
import { useLiteMode } from '@/hooks/useLiteMode';
import { useReducedMotion } from '@/hooks/useMotionPrefs';
import { setTier } from '@/lib/perf';
import { createStill2d } from './still2d';

/**
 * Fundo decorativo (aria-hidden, sem eventos de ponteiro) que se transforma conforme o scroll.
 *
 * - Com GPU: cena Three.js (WebGL). O Three.js so e baixado depois que a pagina fica ociosa.
 *   Se os primeiros quadros forem lentos, o site muda sozinho para o modo leve.
 * - Sem aceleracao de hardware (modo leve): os mesmos pontos desenhados uma unica vez num canvas
 *   2D, sem WebGL e sem loop de animacao. O Three.js nem e baixado.
 * - Com "reduzir movimento" e GPU: a cena WebGL aparece parada (um unico quadro).
 */
export function TechBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const lite = useLiteMode();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    if (lite) {
      const dispose = createStill2d(canvas);
      setReady(true);
      return () => {
        dispose();
        setReady(false);
      };
    }

    if (typeof WebGLRenderingContext === 'undefined') return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    const start = () => {
      import('./scene')
        .then((m) => {
          if (cancelled || !ref.current) return;
          const mobile = window.matchMedia('(max-width: 767px)').matches;
          dispose = m.createScene(ref.current, {
            mobile,
            still: reduced,
            onSlow: () => setTier('lite'),
          });
          setReady(true);
        })
        .catch(() => {
          // Falha ao carregar ou iniciar o WebGL: o site funciona igual, so sem o fundo.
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
  }, [reduced, lite]);

  return (
    <canvas
      // Um canvas que ja recebeu contexto WebGL nao aceita contexto 2D: cada modo tem o seu.
      key={lite ? 'canvas-2d' : 'canvas-webgl'}
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-1000"
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
