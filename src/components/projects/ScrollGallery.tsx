import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { Shot } from '@/content';

/**
 * Duas faixas com telas dos projetos que deslizam em sentidos opostos conforme a rolagem (--p).
 * Decorativa: as mesmas capturas, com descricao, estao em cada projeto. Parada com "reduzir
 * movimento" e no modo leve.
 */
export function ScrollGallery({ shots }: { shots: Shot[] }) {
  const ref = useScrollProgress<HTMLDivElement>();
  if (shots.length < 4) return null;
  const half = Math.ceil(shots.length / 2);
  const rows = [shots.slice(0, half), shots.slice(half)];
  return (
    <div ref={ref} aria-hidden className="scroll-gallery overflow-hidden py-16 md:py-24">
      {rows.map((row, r) => (
        <div key={r} className={r === 0 ? 'scroll-gallery-row' : 'scroll-gallery-row is-reverse mt-4 md:mt-6'}>
          {row.map((s) => (
            <div key={s.src} className="aspect-[16/10] w-[62vw] shrink-0 overflow-hidden rounded-2xl bg-[var(--surface)] md:w-[30vw]">
              <img src={s.src} alt="" loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
