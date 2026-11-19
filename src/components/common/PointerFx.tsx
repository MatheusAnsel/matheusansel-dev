import { useEffect } from 'react';
import { useFinePointer } from '@/hooks/useMotionPrefs';
import { useLiteMode } from '@/hooks/useLiteMode';

// px que o botao magnetico pode andar na direcao do cursor (data-magnetic="strong" anda mais)
const PULL = 10;
const PULL_STRONG = 26;

/**
 * Efeitos de cursor do site inteiro, com um unico listener (delegacao):
 * - [data-magnetic]: o botao e puxado alguns pixels na direcao do mouse;
 * - .tile: um spotlight suave segue o mouse dentro do cartao.
 * So escreve variaveis CSS (sem re-render). Nada roda em toque, com "reduzir movimento" ou no modo leve.
 */
export function PointerFx() {
  const fine = useFinePointer();
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware

  useEffect(() => {
    if (!fine || reduced) return;
    let raf = 0;
    let magnet: HTMLElement | null = null;
    let tile: HTMLElement | null = null;
    let last: PointerEvent | null = null;

    const release = (el: HTMLElement | null) => {
      el?.style.removeProperty('--tx');
      el?.style.removeProperty('--ty');
    };

    const frame = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const nextMagnet = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (nextMagnet !== magnet) {
        release(magnet);
        magnet = nextMagnet;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const MAX_PULL = magnet.dataset.magnetic === 'strong' ? PULL_STRONG : PULL;
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * MAX_PULL;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * MAX_PULL * 0.6;
        magnet.style.setProperty('--tx', `${Math.max(-MAX_PULL, Math.min(MAX_PULL, dx)).toFixed(1)}px`);
        magnet.style.setProperty('--ty', `${Math.max(-MAX_PULL, Math.min(MAX_PULL, dy)).toFixed(1)}px`);
      }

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
      release(magnet);
      magnet = null;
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
