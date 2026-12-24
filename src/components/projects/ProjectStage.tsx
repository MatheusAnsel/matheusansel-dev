import { useEffect, useRef, type MouseEvent, type RefObject } from 'react';
import { ArrowUpRight, ChevronDown, Github, Lock } from 'lucide-react';
import { LayerStack } from '@/components/common/LayerStack';
import { Reveal } from '@/components/common/Reveal';
import { trackOnce } from '@/lib/analytics';
import type { Project } from '@/content';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';
import { heroShot, heroShotAltEn } from '@/content/heroShot';
import { testsOf } from '@/content/me';
import { projects as ptProjects } from '@/content/projects';
import type { Shot } from '@/content';

const external =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium transition min-h-11';

interface Props {
  project: Project;
  index: number;
  total: number;
}

function Heading({ p, index, total, titleId }: { p: Project; index: number; total: number; titleId: string }) {
  const { uiText } = useContent();
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="mono text-sm tabular-nums text-muted-foreground" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
        <span className="pill">{p.status}</span>
        <span className="eyebrow">{p.kicker}</span>
        <span className="sr-only">{uiText.projectOf(index + 1, total)}</span>
      </div>
      <h3 id={titleId} className="project-title mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{p.title}</h3>
    </div>
  );
}

/**
 * Ficha tecnica do projeto, em fonte monoespacada: a assinatura visual do site. So dados que ja estao
 * no projeto (stack, testes contados no README e se o codigo e publico). O status ja esta no selo.
 */
function SpecSheet({ p }: { p: Project }) {
  const { spec } = useContent().projectsContent.labels;
  // Os testes sao contados no texto em portugues (o mesmo que gera o /me.json).
  const pt = ptProjects.find((x) => x.id === p.id);
  const tests = pt ? testsOf(pt) : undefined;
  const rows: [string, string][] = [
    [spec.stack, p.stack.join(' · ')],
    ...(tests ? [[spec.tests, `${tests.aproximado ? '~' : ''}${tests.total} ${spec.testsUnit}`] as [string, string]] : []),
    [spec.code, p.repo ? spec.codePublic : spec.codePrivate],
  ];
  return (
    <dl aria-label={`${spec.title}: ${p.title}`} className="spec-sheet mono grid gap-y-2 border-y border-foreground/10 py-4 text-[0.8125rem] leading-snug">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3">
          <dt className="uppercase tracking-wider text-muted-foreground">{k}</dt>
          <dd className={k === spec.tests ? 'text-signal' : 'text-foreground/90'}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Points({ p }: { p: Project }) {
  const { projectsContent: { labels }, uiText } = useContent();
  return (
    <>
      <h4 className="eyebrow mb-3">{labels.engineering}</h4>
      <ul className="grid gap-3">
        {p.points.map((pt) => (
          <li key={pt.text} className="flex gap-3 text-[0.9375rem] leading-relaxed">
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
            className={`${external} bg-ink text-ink-foreground font-semibold hover:bg-ink/85`}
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
            className={`${external} fill-hover border border-foreground/25`}
          >
            <Github aria-hidden className="size-4" /> {labels.repo} <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">{uiText.newTab}</span>
          </a>
        ) : (
          // Etiqueta, nao botao: nao ha nada para clicar.
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Lock aria-hidden className="size-3.5" /> {labels.privateCode}
          </span>
        )}
      </div>
      {p.note && (
        <p className="mt-3 text-[0.9375rem] text-muted-foreground leading-relaxed max-w-md">
          <NoteText p={p} newTab={uiText.newTab} />
        </p>
      )}
    </>
  );
}

/** Nota do projeto; se `noteLink.text` aparece no texto, esse trecho vira link externo. */
function NoteText({ p, newTab }: { p: Project; newTab: string }) {
  const note = p.note ?? '';
  const link = p.noteLink;
  const at = link ? note.indexOf(link.text) : -1;
  if (!link || at < 0) return <>{note}</>;
  return (
    <>
      {note.slice(0, at)}
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        data-track={`projeto_${p.id}_producao`}
        className="text-foreground underline underline-offset-4 decoration-white/40 hover:decoration-white"
      >
        {link.text}
        <span className="sr-only">{newTab}</span>
      </a>
      {note.slice(at + link.text.length)}
    </>
  );
}

export function Architecture({ p }: { p: Project }) {
  const { labels } = useContent().projectsContent;
  if (!p.layers) return null;
  return (
    <div>
      <h4 className="eyebrow mb-4">{p.layersLabel ?? labels.architecture}</h4>
      <LayerStack layers={p.layers} label={`${labels.architecture}: ${p.title}`} />
    </div>
  );
}

export function Findings({ p }: { p: Project }) {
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

/**
 * Um projeto como linha de uma lista grande: titulo e captura real a esquerda, resultado, resumo,
 * tecnologias e links a direita. A captura aparece sempre, no desktop e no celular, sem depender
 * de hover. Clicar na linha abre os detalhes (pontos de engenharia, arquitetura, achados e as demais
 * capturas, no bloco recolhivel).
 */
export function ProjectStage({ project: p, index, total }: Props) {
  const ref = useRef<HTMLElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const titleId = `project-title-${p.id}`;
  const { labels } = useContent().projectsContent;
  const lang = useLang();
  useProjectView(p.id, ref);

  const [first, ...rest] = p.shots ?? [];
  // Nos detalhes da oficina entra tambem a tela da gestao em modo demonstracao.
  const extra: Shot[] = p.id === 'oficina' ? [{ ...heroShot, alt: lang === 'en' ? heroShotAltEn : heroShot.alt }] : [];
  const more = [...rest, ...extra];
  // Sem arquitetura em camadas, o que prova o projeto sao os achados: ja chegam abertos.
  const openByDefault = !p.layers?.length && Boolean(p.findings?.length);

  const onHeadClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button, summary')) return;
    if (details.current) details.current.open = !details.current.open;
  };

  return (
    <article ref={ref} id={`project-${p.id}`} aria-labelledby={titleId} className="project-row border-t border-foreground/15">
      <div
        onClick={onHeadClick}
        className="mx-auto grid max-w-[980px] gap-6 px-[22px] py-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8 lg:py-14"
      >
        <Reveal className="lg:col-span-7">
          <Heading p={p} index={index} total={total} titleId={titleId} />
        </Reveal>
        {first && (
          <Reveal
            as="figure"
            variant="clip"
            className="tile-media overflow-hidden rounded-2xl border border-foreground/10 lg:col-span-7 lg:col-start-1 lg:row-start-2"
          >
            <img src={first.src} alt={first.alt} width={first.width} height={first.height} loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
            {p.shotsCaption && <figcaption className="sr-only">{p.shotsCaption}</figcaption>}
          </Reveal>
        )}
        <Reveal delay={120} className="grid content-start gap-5 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:pt-12">
          {p.result && (
            <p className="border-l-2 border-signal pl-4 text-base font-medium leading-snug text-foreground">{p.result}</p>
          )}
          <p className="leading-relaxed text-muted-foreground">{p.pitch}</p>
          <SpecSheet p={p} />
          <div><Links p={p} /></div>
        </Reveal>
      </div>

      <details ref={details} open={openByDefault} className="group mx-auto max-w-[980px] px-[22px]">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 border-t border-foreground/10 py-4 text-sm font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
          <span>{openByDefault ? labels.detailsFindings : labels.details}</span>
          <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="grid gap-10 pb-12 pt-4 lg:grid-cols-2 lg:gap-14">
          <div className="grid content-start gap-10">
            <div><Points p={p} /></div>
          </div>
          <div className="grid content-start gap-10">
            <Architecture p={p} />
            <Findings p={p} />
            {more.map((s) => (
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
