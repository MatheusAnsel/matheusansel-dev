import { ArrowUpRight, Github } from 'lucide-react';
import { Chip } from '@/components/common/Chip';
import { Reveal } from '@/components/common/Reveal';
import { discovered, moreProjectsContent as c } from '@/content';

const link =
  'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition min-h-11';

/**
 * Repositorios publicos novos, descobertos automaticamente pela sincronizacao com o GitHub.
 * Cartoes simples e honestos: so o que esta no README e nos metadados do repositorio.
 * Some sozinho se nao houver nenhum.
 */
export function MoreProjects() {
  if (!discovered.length) return null;
  return (
    <section aria-labelledby="more-projects-title" className="relative border-t border-border py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-10">
          <p className="eyebrow mb-4">{c.eyebrow}</p>
          <h3 id="more-projects-title" className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">{c.title}</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">{c.description}</p>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-2">
          {discovered.map((p, i) => {
            const id = `more-${p.id}`;
            return (
              <Reveal as="li" key={p.repo} delay={i * 60} className="surface card-shadow flex flex-col rounded-2xl p-6">
                <article id={`project-${p.id}`} aria-labelledby={id} className="flex h-full flex-col">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="mono rounded-full border border-signal/40 px-2 py-0.5 text-[0.6875rem] text-signal">{p.status}</span>
                    {p.language && <span className="eyebrow">{p.language}</span>}
                  </div>
                  <h4 id={id} className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.pitch}</p>
                  {p.stack.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => <Chip key={s} label={s} />)}
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        data-track={`projeto_${p.id}_publicado`}
                        className={`${link} bg-signal font-semibold text-signal-foreground hover:brightness-110`}
                      >
                        {c.demo} <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    )}
                    <a
                      href={`https://github.com/${p.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      data-track={`projeto_${p.id}_codigo`}
                      className={`${link} surface hover:bg-secondary hover:border-signal/40`}
                    >
                      <Github aria-hidden className="size-4" /> {c.repo} <ArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
