import { useEffect, useRef } from 'react';
import { useLiteMode } from './useLiteMode';

/**
 * Escreve em `--p` (0 a 1) o quanto do elemento ja atravessou a viewport:
 * 0 quando ele comeca a entrar por baixo, 1 quando termina de sair por cima.
 * O CSS usa essa variavel (parallax, linha que se preenche). So escuta o scroll enquanto
 * o elemento esta perto da tela, e nada acontece no modo leve (--p fica em .5).
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--p', '0.5');
    if (reduced) return;

    let raf = 0;
    let active = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        const near = entry.isIntersecting;
        if (near && !active) {
          active = true;
          window.addEventListener('scroll', onScroll, { passive: true });
          window.addEventListener('resize', onScroll);
          update();
        } else if (!near && active) {
          active = false;
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onScroll);
        }
      },
      { rootMargin: '20% 0px 20% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return ref;
}
