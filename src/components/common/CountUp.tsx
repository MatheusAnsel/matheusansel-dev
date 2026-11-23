import { useEffect, useRef } from 'react';
import { useLiteMode } from '@/hooks/useLiteMode';

const DURATION = 1400;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Mostra um texto e faz o primeiro numero dele (10 ou mais) contar de 0 ate o valor quando aparece
 * na tela. A contagem e so visual: o texto do elemento fica sempre com o valor final, e o numero
 * animado e desenhado por cima com ::after (classe `count-up`, em index.css), sem entrar na arvore
 * de acessibilidade. Assim leitor de tela, copia de texto, crawler e quem chega antes da animacao
 * leem o valor real, nunca "0". O HTML pre-renderizado e o modo leve tambem ficam no valor final.
 * Largura fixa em `ch` para o texto em volta nao pular durante a contagem.
 */
export function CountUp({ text, className }: { text: string; className?: string }) {
  const match = /\d{2,}/.exec(text);
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware
  const target = match ? Number(match[0]) : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !target) return;
    const show = (n: number) => el.setAttribute('data-count', String(n));
    const stop = () => {
      el.classList.remove('is-counting');
      el.removeAttribute('data-count');
    };
    show(0);
    el.classList.add('is-counting');
    let raf = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        show(Math.round(easeOutExpo(t) * target));
        if (t < 1) raf = requestAnimationFrame(tick);
        else stop();
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // No topo da primeira visita, espera a cortina de abertura sair.
        const intro = document.documentElement.classList.contains('intro') && el.closest('#hero');
        timer = window.setTimeout(run, intro ? 2450 : 150);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      stop();
    };
  }, [reduced, target]);

  if (!match) return <span className={className}>{text}</span>;
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match[0].length);
  return (
    <span className={className}>
      {before}
      <span ref={ref} className="count-up inline-block tabular-nums" style={{ minWidth: `${match[0].length}ch` }}>
        {match[0]}
      </span>
      {after}
    </span>
  );
}
