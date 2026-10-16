import { useEffect, type RefObject } from 'react';
import { ArrowUpRight, ChevronDown, Github, Lock } from 'lucide-react';
import { Chip } from '@/components/common/Chip';
import { LayerStack } from '@/components/common/LayerStack';
import { Reveal } from '@/components/common/Reveal';
import { ProjectShots } from '@/components/projects/ProjectShots';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { trackOnce } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { projectsContent, type Project } from '@/content';

const { labels } = projectsContent;

const external =
  'inline-flex items-center gap-2 px-5 py-3 rounded-md font-medium transition min-h-11';

const shotFrame = 'overflow-hidden rounded-lg border border-white/10 bg-card elevated-shadow';

interface Props {
  project: Project;
  index: number;
  total: number;
  /**
   * Cartao compacto: identidade, resumo, tecnologias e links ficam a vista; pontos de engenharia,
   * arquitetura e achados vao para um bloco recolhivel (continuam no HTML, so ficam fechados).
   */
  compact?: boolean;
}

function Heading({ p, index, total, titleId }: { p: Project; index: number; total: number; titleId: string }) {
  return (
    <>
      <p className="mono text-xs text-muted-foreground tabular-nums">
        <span className="text-signal">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
      </p>
      <h3 id={titleId} className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-balance">{p.title}</h3>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="eyebrow">{p.kicker}</span>
        <span className="mono text-[0.6875rem] px-2 py-0.5 rounded-md border border-signal/40 text-signal">{p.status}</span>
      </div>
      <p className="mt-5 text-muted-foreground leading-relaxed">{p.pitch}</p>
    </>
  );
}

function Points({ p }: { p: Project }) {
  return (
    <>
      <h4 className="eyebrow mb-3">{labels.engineering}</h4>
      <ul className="grid gap-3">
        {p.points.map((pt) => (
          <li key={pt.text} className="flex gap-3 text-sm leading-relaxed">
            <span className="mono mt-0.5 w-[4.6rem] shrink-0 text-[0.6875rem] uppercase tracking-wide text-signal">{pt.tag}</span>
            <span className="text-foreground/90">{pt.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <>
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
    </>
  );
}

function Architecture({ p }: { p: Project }) {
  if (!p.layers) return null;
  return (
    <div>
      <h4 className="eyebrow mb-4">{p.layersLabel ?? labels.architecture}</h4>
      <LayerStack layers={p.layers} label={`${labels.architecture}: ${p.title}`} />
    </div>
  );
}

function Findings({ p }: { p: Project }) {
  if (!p.findings) return null;
  return (
    <div>
      <h4 className="eyebrow mb-4">{labels.findingsTitle}</h4>
      <ul className="grid gap-3">
        {p.findings.map((f, i) => (
          <Reveal as="li" key={f.before} delay={i * 70} className="surface card-shadow rounded-lg px-4 py-3.5 sm:px-5">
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
  );
}

/** Conta uma vez por visita que a pessoa chegou a ver o projeto (metrica, sem dados pessoais). */
function useProjectView(id: string, ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackOnce(`project:${id}`, 'project_view', { id });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id, ref]);
}

/**
 * Um projeto como "experiencia": a coluna da esquerda fica fixa (identidade, pontos de engenharia,
 * links) enquanto as capturas reais e a arquitetura passam em profundidade pela direita.
 * Em `compact`, o mesmo conteudo vira um cartao curto com o detalhe recolhido.
 */
export function ProjectStage({ project: p, index, total, compact = false }: Props) {
  const ref = useScrollProgress<HTMLElement>();
  const titleId = `project-title-${p.id}`;
  useProjectView(p.id, ref);

  if (compact) {
    const [first, ...rest] = p.shots ?? [];
    // Sem arquitetura em camadas, o que prova o projeto sao os achados: ja chegam abertos.
    const openByDefault = !p.layers?.length && Boolean(p.findings?.length);
    return (
      <article ref={ref} id={`project-${p.id}`} aria-labelledby={titleId} className="relative border-t border-border py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className={cn('grid gap-8 lg:gap-12', first && 'lg:grid-cols-12')}>
            <div className={cn('grid content-start gap-5', first ? 'lg:col-span-7' : 'max-w-3xl')}>
              <Reveal>
                <Heading p={p} index={index} total={total} titleId={titleId} />
              </Reveal>
              <Reveal delay={80} className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => <Chip key={s} label={s} />)}
              </Reveal>
              <Reveal delay={120}>
                <Links p={p} />
              </Reveal>
            </div>

            {first && (
              <Reveal as="figure" delay={100} className="lg:col-span-5 self-start">
                <div className={shotFrame}>
                  <img
                    src={first.src}
                    alt={first.alt}
                    width={first.width}
                    height={first.height}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>
                {p.shotsCaption && <figcaption className="mono mt-3 text-xs text-muted-foreground">{p.shotsCaption}</figcaption>}
              </Reveal>
            )}
          </div>

          <details open={openByDefault} className="group mt-8 rounded-lg surface">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-5 py-3 text-sm font-medium hover:text-signal [&::-webkit-details-marker]:hidden">
              <span>{openByDefault ? labels.detailsFindings : labels.details}</span>
              <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-10 px-5 pb-8 pt-3 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Points p={p} />
              </div>
              <div className="grid content-start gap-10 lg:col-span-7">
                <Architecture p={p} />
                <Findings p={p} />
                {rest.map((s) => (
                  <div key={s.src} className={shotFrame}>
                    <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
          </details>
        </div>
      </article>
    );
  }

  return (
    <article ref={ref} id={`project-${p.id}`} aria-labelledby={titleId} className="relative border-t border-border py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 grid gap-6">
            <Reveal>
              <Heading p={p} index={index} total={total} titleId={titleId} />
            </Reveal>

            <Reveal delay={80}>
              <Points p={p} />
            </Reveal>

            <Reveal delay={120} className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => <Chip key={s} label={s} />)}
            </Reveal>

            <Reveal delay={160}>
              <Links p={p} />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 grid gap-12 content-start">
          <ProjectShots project={p} />
          <Architecture p={p} />
          <Findings p={p} />
        </div>
      </div>
    </article>
  );
}
