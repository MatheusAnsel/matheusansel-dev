import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown, Github, Lock } from 'lucide-react';
import { Architecture, Findings, Points } from '@/components/projects/ProjectStage';
import { Reveal } from '@/components/common/Reveal';
import type { Project } from '@/content';
import { useContent } from '@/hooks/useContent';
import { DEMO_HEALTH, wakeDemo } from '@/lib/wakeDemo';

const link = 'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition min-h-11';

/**
 * Projetos fora do destaque: cartoes com captura, status, resumo, stack em uma linha e links.
 * Mantem o id "project-<id>" para os links internos (mapa de tecnologias, prova do topo) continuarem
 * funcionando. Pontos de engenharia, arquitetura e achados ficam num bloco recolhido no fim do cartao
 * (continuam no HTML para quem le sem JavaScript).
 */
export function CompactProjects({ items }: { items: Project[] }) {
  const { compactProjectsContent: c, projectsContent: { labels }, uiText } = useContent();
  const section = useRef<HTMLElement>(null);

  // Cartao com demo em API gratuita: acorda a API quando o cartao aparece (uma vez por visita).
  useEffect(() => {
    const root = section.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.wake;
          if (id) wakeDemo(id);
          io.unobserve(e.target);
        }
      },
      { threshold: 0.4 },
    );
    root.querySelectorAll<HTMLElement>('[data-wake]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <section ref={section} aria-labelledby="compact-projects-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <h3 id="compact-projects-title" className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{c.title}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{c.description}</p>
        </Reveal>

        {/* No celular os cartoes ficam lado a lado com rolagem horizontal (encaixe): a pagina fica bem
            mais curta. A partir de 768 px, grade de duas colunas. */}
        <ul aria-label={c.title} tabIndex={0} className="card-rail -mx-6 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:items-start md:overflow-visible md:px-0 md:pb-0">
          {items.map((p, i) => {
            const titleId = `project-title-${p.id}`;
            const shot = p.shots?.[0];
            return (
              <Reveal as="li" key={p.id} delay={i * 60} className="tile flex w-[85%] shrink-0 snap-start flex-col p-6 md:w-auto md:p-7">
                <article id={`project-${p.id}`} aria-labelledby={titleId} data-wake={DEMO_HEALTH[p.id] && p.demo ? p.id : undefined} className="flex h-full flex-col">
                  {shot && (
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="mb-5 aspect-[16/10] w-full rounded-2xl bg-[hsl(0_0%_12%)] object-cover object-top"
                    />
                  )}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="pill">{p.status}</span>
                    <span className="eyebrow">{p.kicker}</span>
                  </div>
                  <h3 id={titleId} className="mt-3 text-2xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 line-clamp-4 text-base leading-relaxed text-muted-foreground">{p.pitch}</p>
                  <p className="mono mt-4 text-[0.8125rem] text-foreground/80">{p.stack.join(' · ')}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        data-track={`projeto_${p.id}_publicado`}
                        onPointerEnter={() => wakeDemo(p.id)}
                        onFocus={() => wakeDemo(p.id)}
                        className={`${link} bg-white font-semibold text-black hover:bg-white/85`}
                      >
                        {labels.demo} <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only">{uiText.newTab}</span>
                      </a>
                    )}
                    {p.repo ? (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        data-track={`projeto_${p.id}_codigo`}
                        className={`${link} border border-white/25 hover:border-white`}
                      >
                        <Github aria-hidden className="size-4" /> {labels.repo} <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only">{uiText.newTab}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Lock aria-hidden className="size-3.5" /> {labels.privateCode}
                      </span>
                    )}
                  </div>
                  <details className="group mt-6 border-t border-white/10">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
                      <span>{p.findings?.length && !p.layers?.length ? labels.detailsFindings : labels.details}</span>
                      <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="grid gap-8 pb-2 pt-3">
                      <div><Points p={p} /></div>
                      <Architecture p={p} />
                      <Findings p={p} />
                    </div>
                  </details>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
