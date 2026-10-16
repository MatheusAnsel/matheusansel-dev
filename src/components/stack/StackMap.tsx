import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

// No servidor (pre-render do build) useLayoutEffect nao faz nada e gera aviso; la usamos useEffect.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/utils';
import { projects, stackContent, stackLayers, stackRelations, studying } from '@/content';

const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));
const allNodes = stackLayers.flatMap((l) => l.nodes.map((n) => ({ ...n, layer: l.label })));
const nodeById = Object.fromEntries(allNodes.map((n) => [n.id, n]));

const neighbours = (id: string) =>
  stackRelations.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));

interface Line { x1: number; y1: number; x2: number; y2: number; id: string }

/**
 * "Arquitetura viva": as camadas de um sistema e as conexoes reais entre as tecnologias.
 * Passar o mouse, focar ou tocar numa tecnologia desenha as ligacoes e mostra onde foi usada.
 * Tudo isso tambem existe como texto (sr-only e painel), entao nada depende do hover.
 */
export function StackMap() {
  const railRef = useScrollProgress<HTMLDivElement>();
  const boxRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const active = pinned ?? hover;
  const related = useMemo(() => (active ? neighbours(active) : []), [active]);
  const focusSet = useMemo(() => new Set(active ? [active, ...related] : []), [active, related]);

  useIsoLayoutEffect(() => {
    if (!active || !boxRef.current) {
      setLines([]);
      return;
    }
    const compute = () => {
      const box = boxRef.current!.getBoundingClientRect();
      const from = nodeRefs.current[active]?.getBoundingClientRect();
      if (!from) return;
      // Ponto na borda do no que "olha" para o outro no, para a linha nao cruzar o texto.
      const anchor = (r: DOMRect, o: DOMRect) => {
        const cx = r.left - box.left + r.width / 2;
        const cy = r.top - box.top + r.height / 2;
        const sameRow = Math.abs(r.top - o.top) < r.height * 0.6;
        if (sameRow) return { x: o.left > r.left ? r.right - box.left : r.left - box.left, y: cy };
        return { x: cx, y: o.top > r.top ? r.bottom - box.top : r.top - box.top };
      };
      setLines(
        related.flatMap((id) => {
          const r = nodeRefs.current[id]?.getBoundingClientRect();
          if (!r) return [];
          const a = anchor(from, r);
          const b = anchor(r, from);
          return [{ id, x1: a.x, y1: a.y, x2: b.x, y2: b.y }];
        }),
      );
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, [active, related]);

  const info = active ? nodeById[active] : null;

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative pt-24 md:pt-32 border-t border-border mt-16 md:mt-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading id="stack-title" title={stackContent.title} description={stackContent.description} />

        <div ref={railRef} className="rail pl-5 md:pl-8">
          <div ref={boxRef} className="relative grid gap-4">

            {stackLayers.map((layer, i) => (
              <Reveal key={layer.id} delay={i * 60} className="relative grid gap-3 md:grid-cols-[12rem_1fr] md:gap-8 rounded-lg surface px-4 py-4 md:px-6 md:py-5">
                <div>
                  <h3 className="eyebrow !text-foreground/90">
                    <span className="text-signal tabular-nums mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {layer.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-snug">{layer.caption}</p>
                </div>
                <ul className="relative z-10 flex flex-wrap gap-2 content-start">
                  {layer.nodes.map((n) => {
                    const isActive = active === n.id;
                    const isRelated = focusSet.has(n.id) && !isActive;
                    return (
                      <li key={n.id}>
                        <button
                          type="button"
                          ref={(el) => { nodeRefs.current[n.id] = el; }}
                          aria-pressed={pinned === n.id}
                          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(n.id)}
                          onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(null)}
                          onFocus={() => setHover(n.id)}
                          onBlur={() => setHover(null)}
                          onClick={() => setPinned((p) => (p === n.id ? null : n.id))}
                          className={cn(
                            'mono min-h-11 rounded-lg border px-3 py-2 text-sm transition-colors bg-card',
                            isActive ? 'border-signal text-signal' : isRelated ? 'border-signal/50 text-foreground' : 'border-border text-foreground/85 hover:border-signal/40',
                            active && !isActive && !isRelated && 'opacity-40',
                          )}
                        >
                          {n.label}
                          <span className="sr-only">
                            . Usado em {n.usedIn.map((id) => projectById[id].title).join(', ')}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
            <svg aria-hidden className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible">
              {lines.map((l) => (
                <line
                  key={l.id}
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke="var(--signal)"
                  strokeWidth="1.25"
                  strokeOpacity="0.7"
                  strokeDasharray="4 4"
                />
              ))}
            </svg>
          </div>
        </div>

        <div aria-live="polite" className="mt-6 min-h-[8.5rem] rounded-lg border border-dashed border-border px-5 py-4">
          {info ? (
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr] sm:gap-8">
              <div>
                <p className="eyebrow">{info.layer}</p>
                <p className="mono mt-1 text-lg text-signal">{info.label}</p>
                {info.note && <p className="mt-1 text-sm text-muted-foreground">{info.note}</p>}
              </div>
              <div className="text-sm">
                <p className="eyebrow mb-1.5">{stackContent.usedIn}</p>
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {info.usedIn.map((id) => (
                    <li key={id}>
                      <a href={`#project-${id}`} className="underline decoration-signal/50 underline-offset-4 hover:text-signal">
                        {projectById[id].title.split(' — ')[0]}
                      </a>
                    </li>
                  ))}
                </ul>
                {related.length > 0 && (
                  <>
                    <p className="eyebrow mt-3 mb-1.5">{stackContent.connectsWith}</p>
                    <p className="mono text-xs text-foreground/85">{related.map((id) => nodeById[id].label).join(' · ')}</p>
                  </>
                )}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{stackContent.hint}</p>
          )}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="eyebrow">{studying.label}</span>
          {studying.items.map((s) => (
            <span key={s.label} className="text-muted-foreground">
              <span className="mono text-foreground/90">{s.label}</span>: {s.note}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
