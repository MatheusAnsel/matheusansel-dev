import { ArrowUpRight, Github } from 'lucide-react';
import { Chip } from '@/components/common/Chip';
import { Reveal } from '@/components/common/Reveal';
import { useContent } from '@/hooks/useContent';

const link =
  'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition min-h-11';

/**
 * Repositorios publicos novos, descobertos automaticamente pela sincronizacao com o GitHub.
 * Cartoes simples e honestos: so o que esta no README e nos metadados do repositorio.
 * Some sozinho se nao houver nenhum.
 */
export function MoreProjects() {
  const { moreProjects, moreProjectsContent: c, uiText } = useContent();
  if (!moreProjects.length) return null;
  return (
    <section aria-labelledby="more-projects-title" className="relative border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-[980px] px-[22px]">
        <Reveal className="max-w-2xl mb-10">
          <h3 id="more-projects-title" className="text-3xl md:text-4xl font-bold tracking-tight text-balance">{c.title}</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">{c.description}</p>
        </Reveal>

        {/* No celular os cartoes ficam lado a lado com rolagem horizontal (encaixe): a pagina fica bem
            mais curta. A partir de 768 px, grade de duas colunas. */}
        <ul aria-label={c.title} tabIndex={0} className="card-rail -mx-6 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:items-start md:overflow-visible md:px-0 md:pb-0">
          {moreProjects.map((p, i) => {
            const id = `more-${p.id}`;
            return (
              <Reveal as="li" key={p.repo} delay={i * 60} className="tile flex w-[85%] shrink-0 snap-start flex-col p-6 md:w-auto md:p-7">
                <article id={`project-${p.id}`} aria-labelledby={id} className="flex h-full flex-col">
                  {p.shots?.[0] && (
                    <img
                      src={p.shots[0].src}
                      alt={p.shots[0].alt}
                      width={p.shots[0].width}
                      height={p.shots[0].height}
                      loading="lazy"
                      decoding="async"
                      className="mb-5 aspect-[16/10] w-full rounded-2xl bg-[hsl(0_0%_12%)] object-cover object-top"
                    />
                  )}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-sm font-medium text-signal">{p.status}</span>
                    {p.language && <span className="eyebrow">{p.language}</span>}
                  </div>
                  <h4 id={id} className="mt-3 text-2xl font-bold tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{p.pitch}</p>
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
                        className={`${link} bg-ink font-semibold text-ink-foreground hover:bg-ink/85`}
                      >
                        {c.demo} <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only">{uiText.newTab}</span>
                      </a>
                    )}
                    <a
                      href={`https://github.com/${p.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      data-track={`projeto_${p.id}_codigo`}
                      className={`${link} border border-foreground/25 hover:border-foreground`}
                    >
                      <Github aria-hidden className="size-4" /> {c.repo} <ArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only">{uiText.newTab}</span>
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
