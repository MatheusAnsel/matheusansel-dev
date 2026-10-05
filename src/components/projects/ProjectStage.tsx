import { useEffect } from 'react';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { Chip } from '@/components/common/Chip';
import { LayerStack } from '@/components/common/LayerStack';
import { Reveal } from '@/components/common/Reveal';
import { ProjectShots } from '@/components/projects/ProjectShots';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { trackOnce } from '@/lib/analytics';
import { projectsContent, type Project } from '@/content';

const { labels } = projectsContent;

const external =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium transition min-h-11';

interface Props {
  project: Project;
  index: number;
  total: number;
}

/**
 * Um projeto como "experiencia": a coluna da esquerda fica fixa (identidade, pontos de engenharia,
 * links) enquanto as capturas reais e a arquitetura passam em profundidade pela direita.
 */
export function ProjectStage({ project: p, index, total }: Props) {
  const ref = useScrollProgress<HTMLElement>();
  const titleId = `project-title-${p.id}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackOnce(`project:${p.id}`, 'project_view', { id: p.id });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [p.id, ref]);

  return (
    <article ref={ref} id={`project-${p.id}`} aria-labelledby={titleId} className="relative border-t border-border py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 grid gap-6">
            <Reveal>
              <p className="mono text-xs text-muted-foreground tabular-nums">
                <span className="text-signal">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
              </p>
              <h3 id={titleId} className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-balance">{p.title}</h3>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="eyebrow">{p.kicker}</span>
                <span className="mono text-[0.6875rem] px-2 py-0.5 rounded-full border border-signal/40 text-signal">{p.status}</span>
              </div>
              <p className="mt-5 text-muted-foreground leading-relaxed">{p.pitch}</p>
            </Reveal>

            <Reveal delay={80}>
              <h4 className="eyebrow mb-3">{labels.engineering}</h4>
              <ul className="grid gap-3">
                {p.points.map((pt) => (
                  <li key={pt.text} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mono mt-0.5 w-[4.6rem] shrink-0 text-[0.6875rem] uppercase tracking-wide text-signal">{pt.tag}</span>
                    <span className="text-foreground/90">{pt.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => <Chip key={s} label={s} />)}
            </Reveal>

            <Reveal delay={160}>
              <div className="flex flex-wrap items-center gap-3">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    data-track={`projeto_${p.id}_publicado`}
                    className={`${external} bg-signal text-signal-foreground font-semibold hover:brightness-110`}
                  >
                    {labels.demo} <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                )}
                {p.repo ? (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    data-track={`projeto_${p.id}_codigo`}
                    className={`${external} surface hover:bg-secondary hover:border-signal/40`}
                  >
                    <Github aria-hidden className="size-4" /> {labels.repo} <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <span className={`${external} surface text-muted-foreground`}>
                    <Lock aria-hidden className="size-4" /> {labels.privateCode}
                  </span>
                )}
              </div>
              {p.note && <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-md">{p.note}</p>}
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 grid gap-12 content-start">
          <ProjectShots project={p} />

          {p.layers && (
            <div>
              <h4 className="eyebrow mb-4">{p.layersLabel ?? labels.architecture}</h4>
              <LayerStack layers={p.layers} label={`${labels.architecture}: ${p.title}`} />
            </div>
          )}

          {p.findings && (
            <div>
              <h4 className="eyebrow mb-4">{labels.findingsTitle}</h4>
              <ul className="grid gap-3">
                {p.findings.map((f, i) => (
                  <Reveal as="li" key={f.before} delay={i * 70} className="surface card-shadow rounded-xl px-4 py-3.5 sm:px-5">
                    <p className="text-sm text-muted-foreground">
                      <span className="sr-only">{labels.before}: </span>
                      <span aria-hidden className="mono mr-2 text-[0.6875rem] uppercase tracking-wide">{labels.before}</span>
                      <span className="line-through decoration-muted-foreground/60">{f.before}</span>
                    </p>
                    <p className="mt-1.5 text-sm text-foreground">
                      <span className="sr-only">{labels.after}: </span>
                      <span aria-hidden className="mono mr-2 text-[0.6875rem] uppercase tracking-wide text-signal">{labels.after}</span>
                      {f.after}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
