import { useEffect } from 'react';
import { useFinePointer } from '@/hooks/useMotionPrefs';
import { useLiteMode } from '@/hooks/useLiteMode';

/**
 * Efeito de cursor do site inteiro, com um unico listener (delegacao): um spotlight suave segue o
 * mouse dentro dos cartoes (.tile). So escreve variaveis CSS (sem re-render). Nada roda em toque nem
 * no modo leve.
 */
export function PointerFx() {
  const fine = useFinePointer();
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware

  useEffect(() => {
    if (!fine || reduced) return;
    let raf = 0;
    let tile: HTMLElement | null = null;
    let last: PointerEvent | null = null;

    const frame = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;
      const nextTile = target?.closest<HTMLElement>('.tile') ?? null;
      if (nextTile !== tile) {
        if (tile) delete tile.dataset.spot;
        tile = nextTile;
        if (tile) tile.dataset.spot = '';
      }
      if (tile) {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        tile.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      if (tile) delete tile.dataset.spot;
      tile = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      onLeave();
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [fine, reduced]);

  return null;
}
