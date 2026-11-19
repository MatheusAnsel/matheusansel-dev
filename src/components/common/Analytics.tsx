import { useEffect } from 'react';
import { track, trackOnce } from '@/lib/analytics';

/**
 * Liga a medicao: cliques em [data-track], profundidade de scroll e tempo de engajamento.
 * Nao renderiza nada e nao envia dados por conta propria (veja src/lib/analytics.ts).
 */
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (el?.dataset.track) track('cta_click', { id: el.dataset.track });
    };
    document.addEventListener('click', onClick);

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        const pct = (window.scrollY / max) * 100;
        [25, 50, 75, 100].forEach((p) => {
          if (pct >= p - 1) trackOnce(`depth:${p}`, 'scroll_depth', { percent: p });
        });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Cada envio leva so o tempo novo desde o anterior: somando os eventos da visita sai o total,
    // sem contar duas vezes quem sai e volta para a aba.
    let pendingMs = 0;
    let since = document.visibilityState === 'visible' ? performance.now() : 0;
    const flush = () => {
      if (since) {
        pendingMs += performance.now() - since;
        since = 0;
      }
      if (pendingMs > 1000) {
        track('engagement_time', { seconds: Math.round(pendingMs / 1000) });
        pendingMs = 0;
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush();
      else since = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flush);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flush);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
