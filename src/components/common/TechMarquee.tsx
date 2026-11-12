import { useMemo } from 'react';
import { useContent } from '@/hooks/useContent';

/**
 * Faixa com as tecnologias usadas nos projetos, rolando sem parar. E so decoracao (aria-hidden):
 * a mesma lista, com onde cada tecnologia foi usada, esta em "Como construo". Para com o mouse em
 * cima, e fica parada com "reduzir movimento" ou no modo leve.
 */
export function TechMarquee() {
  const { stackLayers } = useContent();
  const labels = useMemo(
    () => [...new Set(stackLayers.flatMap((l) => l.nodes.map((n) => n.label)))],
    [stackLayers],
  );
  const track = (
    <ul className="marquee-track">
      {labels.map((label) => (
        <li key={label} className="whitespace-nowrap text-2xl md:text-4xl font-bold tracking-tight text-foreground/40">
          {label}
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden className="marquee border-y border-border py-6 md:py-8 select-none">
      {track}
      {track}
    </div>
  );
}
