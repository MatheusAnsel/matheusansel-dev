import { useEffect, useRef, useState } from 'react';
import { useLiteMode } from '@/hooks/useLiteMode';
import { useBackdropPause } from '@/hooks/useBackdropPause';
import { usePrefersReducedMotion, useReducedMotion } from '@/hooks/useMotionPrefs';
import { setTier } from '@/lib/perf';
import { createAnimated2d, createStill2d } from './still2d';

/**
 * Fundo decorativo (aria-hidden, sem eventos de ponteiro) que se transforma conforme o scroll.
 *
 * - Com GPU: cena Three.js (WebGL). O Three.js so e baixado depois que a pagina fica ociosa.
 *   Se os primeiros quadros forem lentos, o site muda sozinho para o modo leve.
 * - Sem aceleracao de hardware (modo leve): os mesmos pontos num canvas 2D, sem WebGL (o Three.js
 *   nem e baixado). As formas se transformam no scroll e giram devagar (~30 quadros por segundo).
 *   Se a maquina nao aguentar, ou com "reduzir movimento", fica um unico quadro parado.
 * - Com "reduzir movimento" e GPU: a cena WebGL aparece parada (um unico quadro).
 */
export function TechBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused] = useBackdropPause();
  // Parado quando o sistema pede menos movimento, no modo leve (sem GPU) ou quando o visitante pausa.
  const reduced = useReducedMotion() || paused;
  const prefersReduced = usePrefersReducedMotion();
  const lite = useLiteMode();
  const [ready, setReady] = useState(false);
  const [tooSlow, setTooSlow] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    if (lite) {
      const animate = !prefersReduced && !paused && !tooSlow;
      const dispose = animate ? createAnimated2d(canvas, { onSlow: () => setTooSlow(true) }) : createStill2d(canvas);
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
  }, [reduced, prefersReduced, paused, lite, tooSlow]);

  return (
    <canvas
      // Um canvas que ja recebeu contexto WebGL nao aceita contexto 2D, e um contexto WebGL perdido
      // nao volta: cada modo (e cada pausa/retomada com GPU) ganha um canvas novo.
      key={lite ? 'canvas-2d' : `canvas-webgl-${reduced ? 'parado' : 'animado'}`}
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-1000"
      style={{ opacity: ready ? 0.4 : 0 }}
    />
  );
}
