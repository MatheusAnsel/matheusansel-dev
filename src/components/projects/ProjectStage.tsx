import { useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowUpRight, ChevronDown, Github, Lock } from 'lucide-react';
import { Chip } from '@/components/common/Chip';
import { LayerStack } from '@/components/common/LayerStack';
import { Reveal } from '@/components/common/Reveal';
import { ProjectShots } from '@/components/projects/ProjectShots';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { trackOnce } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type { Project } from '@/content';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';
import { heroShot, heroShotAltEn } from '@/content/heroShot';
import type { Shot } from '@/content';

const external =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium transition min-h-11';

const shotFrame = 'overflow-hidden rounded-md border border-border bg-card elevated-shadow';

interface Props {
  project: Project;
  index: number;
  total: number;
  /**
   * Cartao compacto: identidade, resumo, tecnologias e links ficam a vista; pontos de engenharia,
   * arquitetura e achados vao para um bloco recolhivel (continuam no HTML, so ficam fechados).
   */
  compact?: boolean;
  /** Cartao de destaque: ocupa a largura toda da grade, com a imagem ao lado do texto. */
  featured?: boolean;
}

function Heading({ p, index, total, titleId, featured = false }: { p: Project; index: number; total: number; titleId: string; featured?: boolean }) {
  const { uiText } = useContent();
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="pill">{p.status}</span>
        <span className="eyebrow">{p.kicker}</span>
        <span className="sr-only">{uiText.projectOf(index + 1, total)}</span>
      </div>
      <h3 id={titleId} className={cn('mt-4 font-bold tracking-tight text-balance', featured ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl')}>{p.title}</h3>
      <p className="mt-4 text-muted-foreground leading-relaxed">{p.pitch}</p>
    </div>
  );
}

function Points({ p }: { p: Project }) {
  const { projectsContent: { labels }, uiText } = useContent();
  return (
    <>
      <h4 className="eyebrow mb-3">{labels.engineering}</h4>
      <ul className="grid gap-3">
        {p.points.map((pt) => (
          <li key={pt.text} className="flex gap-3 text-sm leading-relaxed">
            <span className="mt-px w-[4.6rem] shrink-0 text-xs font-medium text-foreground">{uiText.tags[pt.tag] ?? pt.tag}</span>
            <span className="text-foreground/90">{pt.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Links({ p }: { p: Project }) {
  const { projectsContent: { labels }, uiText } = useContent();
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            data-track={`projeto_${p.id}_publicado`}
            className={`${external} bg-white text-black font-semibold hover:bg-white/85`}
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
            className={`${external} border border-white/25 hover:border-white`}
          >
            <Github aria-hidden className="size-4" /> {labels.repo} <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">{uiText.newTab}</span>
          </a>
        ) : (
          <span className={`${external} border border-white/15 text-muted-foreground`}>
            <Lock aria-hidden className="size-4" /> {labels.privateCode}
          </span>
        )}
      </div>
      {p.note && <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-md">{p.note}</p>}
    </>
  );
}

function Architecture({ p }: { p: Project }) {
  const { labels } = useContent().projectsContent;
  if (!p.layers) return null;
  return (
    <div>
      <h4 className="eyebrow mb-4">{p.layersLabel ?? labels.architecture}</h4>
      <LayerStack layers={p.layers} label={`${labels.architecture}: ${p.title}`} />
    </div>
  );
}

function Findings({ p }: { p: Project }) {
  const { labels } = useContent().projectsContent;
  if (!p.findings) return null;
  return (
    <div>
      <h4 className="eyebrow mb-4">{labels.findingsTitle}</h4>
      <ul className="grid gap-3">
        {p.findings.map((f, i) => (
          <Reveal as="li" key={f.before} delay={i * 70} className="surface rounded-full px-4 py-3.5 sm:px-5">
            <p className="text-sm text-muted-foreground">
              <span className="sr-only">{labels.before}: </span>
              <span aria-hidden className="mr-2 text-xs font-medium">{labels.before}</span>
              <span className="line-through decoration-muted-foreground/60">{f.before}</span>
            </p>
            <p className="mt-1.5 text-sm text-foreground">
              <span className="sr-only">{labels.after}: </span>
              <span aria-hidden className="mr-2 text-xs font-medium text-signal">{labels.after}</span>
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

/** Indice da captura que esta no meio da tela (para o indicador da vitrine). */
function useActiveShot(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.shot));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  return { refs, active };
}

/**
 * Vitrine do projeto em destaque: no desktop o texto fica parado (sticky) enquanto as capturas reais
 * passam ao lado, cada uma abrindo com o reveal "clip", e um indicador mostra em qual delas a pessoa
 * esta. No celular vira uma sequencia normal: texto e depois as imagens.
 */
function FeaturedReel({ p, index, total, titleId, shots }: { p: Project; index: number; total: number; titleId: string; shots: Shot[] }) {
  const { refs, active } = useActiveShot(shots.length);
  return (
    <div className="grid lg:grid-cols-2 lg:items-start">
      <div className="lg:sticky lg:top-24 grid content-start gap-5 p-6 md:p-8 lg:p-10">
        <Heading p={p} index={index} total={total} titleId={titleId} featured />
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => <Chip key={s} label={s} />)}
        </div>
        <Links p={p} />
        <ol aria-hidden className="mt-2 hidden lg:grid gap-2">
          {shots.map((s, i) => (
            <li key={s.src} className={cn('flex items-center gap-3 text-sm transition-colors duration-300', i === active ? 'text-foreground' : 'text-muted-foreground/60')}>
              <span className="mono w-6 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className={cn('h-px bg-current transition-[width] duration-500', i === active ? 'w-10' : 'w-4')} />
              <span className="line-clamp-1">{s.alt}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-4 p-4 pt-0 md:p-6 md:pt-0 lg:p-6 lg:pl-0">
        {shots.map((s, i) => (
          <figure key={s.src} ref={(el) => { refs.current[i] = el; }} data-shot={i}>
            <Reveal variant="clip" className="tile-media rounded-[1.25rem]">
              <img
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-top"
              />
            </Reveal>
            <figcaption className="mt-2 px-1 text-xs text-muted-foreground leading-snug lg:sr-only">{s.alt}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * Um projeto como "experiencia": a coluna da esquerda fica fixa (identidade, pontos de engenharia,
 * links) enquanto as capturas reais e a arquitetura passam em profundidade pela direita.
 * Em `compact`, o mesmo conteudo vira um cartao curto com o detalhe recolhido.
 */
export function ProjectStage({ project: p, index, total, compact = false, featured = false }: Props) {
  const ref = useScrollProgress<HTMLElement>();
  const titleId = `project-title-${p.id}`;
  const { labels } = useContent().projectsContent;
  const lang = useLang();
  useProjectView(p.id, ref);

  if (compact) {
    const [first, ...rest] = p.shots ?? [];
    // Na vitrine da oficina entra tambem a tela da gestao (a mesma do topo do site).
    const reelShots: Shot[] = featured
      ? [...(p.shots ?? []), ...(p.id === 'oficina' ? [{ ...heroShot, alt: lang === 'en' ? heroShotAltEn : heroShot.alt }] : [])]
      : [];
    const reel = reelShots.length > 1;
    // Sem arquitetura em camadas, o que prova o projeto sao os achados: ja chegam abertos.
    const openByDefault = !p.layers?.length && Boolean(p.findings?.length);
    return (
      <article
        ref={ref}
        id={`project-${p.id}`}
        aria-labelledby={titleId}
        // overflow-clip (e nao hidden): corta os cantos sem quebrar o sticky da vitrine.
        className={cn('tile flex flex-col overflow-clip', featured && 'md:col-span-2')}
      >
        {reel ? (
          <FeaturedReel p={p} index={index} total={total} titleId={titleId} shots={reelShots} />
        ) : (
        <div className={cn('grid', featured && first && 'lg:grid-cols-2 lg:items-stretch')}>
          {first && (
            <Reveal as="figure" variant="clip" className={cn('tile-media', featured && 'lg:order-2')}>
              <img
                src={first.src}
                alt={first.alt}
                width={first.width}
                height={first.height}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-top"
              />
              {p.shotsCaption && <figcaption className="sr-only">{p.shotsCaption}</figcaption>}
            </Reveal>
          )}
          <Reveal delay={150} className={cn('grid content-start gap-5 p-6 md:p-8', featured && 'lg:p-10')}>
            <Heading p={p} index={index} total={total} titleId={titleId} featured={featured} />
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => <Chip key={s} label={s} />)}
            </div>
            <Links p={p} />
          </Reveal>
        </div>
        )}

        <details open={openByDefault} className="group mt-auto border-t border-border">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 text-sm font-medium text-muted-foreground hover:text-foreground md:px-8 [&::-webkit-details-marker]:hidden">
            <span>{openByDefault ? labels.detailsFindings : labels.details}</span>
            <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className={cn('grid gap-10 px-6 pb-8 pt-2 md:px-8', featured && 'lg:grid-cols-2 lg:gap-14')}>
            <div>
              <Points p={p} />
            </div>
            <div className="grid content-start gap-10">
              <Architecture p={p} />
              <Findings p={p} />
              {!reel && rest.map((s) => (
                <div key={s.src} className="overflow-hidden rounded-2xl">
                  <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                </div>
              ))}
            </div>
          </div>
        </details>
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
