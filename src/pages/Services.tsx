import { ArrowUpRight, Check, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useContent } from '@/hooks/useContent';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { WhatsappFloat } from '@/components/common/WhatsappCta';
import { formatPrice, isRange } from '@/content/services';
import { cn } from '@/lib/utils';

const primary =
  'group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground hover:bg-ink/85';
const secondary =
  'fill-hover inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/25 px-6 py-3 font-medium';

/**
 * /servicos: para o dono de negocio, nao para o recrutador. Mensagem, pacotes com preco de partida,
 * casos reais (os mesmos projetos da Home, contados pelo lado do cliente), como funciona e duvidas.
 * Todo botao de acao abre o WhatsApp com a mensagem de orcamento ja escrita.
 */
export default function Services() {
  const { services: s, servicesWhatsappHref: wa, projects, developerInfo, uiText } = useContent();
  const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

  const waLink = (track: string, label: string, className: string) => (
    <a href={wa} target="_blank" rel="noreferrer" data-track={track} className={className}>
      <FaWhatsapp aria-hidden className="size-5 text-[#128C4A]" /> {label}
      <span className="sr-only">{uiText.newTab}</span>
    </a>
  );

  return (
    <div className="relative">
      {/* Topo */}
      <section id="hero" aria-labelledby="services-title" className="relative pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal as="p" className="eyebrow mb-5">{s.hero.eyebrow}</Reveal>
          <Reveal delay={100}>
            <h1 id="services-title" className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-7xl">
              {s.hero.title}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{s.hero.text}</p>
          </Reveal>
          <Reveal delay={300} className="mt-8 flex flex-wrap items-center gap-3">
            {waLink('servicos_topo_whatsapp', s.hero.cta, primary)}
            <a href="#casos" data-track="servicos_topo_casos" className={secondary}>{s.hero.secondary}</a>
          </Reveal>
          <Reveal as="ul" delay={400} className="mt-12 grid gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-3">
            {s.hero.proof.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-snug text-foreground/90 sm:text-[0.9375rem]">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-signal" />
                {item}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pacotes */}
      <section id="pacotes" aria-labelledby="pacotes-title" className="scroll-mt-20 border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionHeading id="pacotes-title" title={s.packages.title} description={s.packages.description} />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {s.packages.items.map((pk, i) => {
              const price = formatPrice(pk.id);
              return (
                <Reveal
                  as="li"
                  key={pk.id}
                  delay={i * 70}
                  className={cn('tile flex flex-col p-6', pk.highlight && 'ring-1 ring-signal/70')}
                >
                  {pk.highlight && <p className="pill mb-4 self-start !text-signal">{s.packages.highlight}</p>}
                  <h3 className="text-xl font-semibold tracking-tight">{pk.name}</h3>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{pk.forWho}</p>
                  <p className="mt-5">
                    {!isRange(pk.id) && <span className="block text-xs uppercase tracking-wider text-muted-foreground">{s.packages.from}</span>}
                    <span className="text-3xl font-bold tracking-tight tabular-nums">{price ?? s.packages.pending}</span>
                    {pk.period && <span className="text-base text-muted-foreground">{pk.period}</span>}
                  </p>
                  {pk.note && <p className="mt-1 text-sm text-muted-foreground">{pk.note}</p>}
                  <ul className="mt-5 grid gap-2 text-sm">
                    {pk.items.map((it) => (
                      <li key={it} className="flex gap-2 leading-snug">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-signal" />
                        <span className="text-foreground/90">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    data-track={`servicos_pacote_${pk.id}`}
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-6 text-sm font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {s.packages.cta} <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">{`: ${pk.name}${uiText.newTab}`}</span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Casos */}
      <section id="casos" aria-labelledby="casos-title" className="scroll-mt-20 border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionHeading id="casos-title" title={s.cases.title} description={s.cases.description} />
          <div className="grid gap-14 md:gap-20">
            {s.cases.items.map((c) => {
              const p = projectById[c.projectId];
              const shot = p?.shots?.[0];
              const href = c.href ?? p?.demo;
              return (
                <article key={c.projectId} id={`caso-${c.projectId}`} aria-labelledby={`caso-${c.projectId}-title`} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  {shot && (
                    <Reveal as="figure" variant="clip" className="tile-media overflow-hidden rounded-2xl border border-foreground/10 lg:col-span-7">
                      <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
                    </Reveal>
                  )}
                  <Reveal delay={120} className="grid content-start gap-4 lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className={cn('pill', c.live && '!text-signal')}>{c.live ? s.cases.labels.live : s.cases.labels.ready}</span>
                      <span className="eyebrow">{c.segment}</span>
                    </div>
                    <h3 id={`caso-${c.projectId}-title`} className="text-3xl font-bold tracking-tight">{c.client}</h3>
                    <dl className="grid gap-3 text-[0.9375rem] leading-relaxed">
                      <div><dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.cases.labels.situation}</dt><dd className="mt-1 text-foreground/90">{c.situation}</dd></div>
                      <div><dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.cases.labels.solution}</dt><dd className="mt-1 text-foreground/90">{c.solution}</dd></div>
                      <div><dt className="text-xs font-medium uppercase tracking-wider text-signal">{s.cases.labels.result}</dt><dd className="mt-1 border-l-2 border-signal pl-3 font-medium text-foreground">{c.result}</dd></div>
                    </dl>
                    {href && (
                      <a href={href} target="_blank" rel="noreferrer" data-track={`servicos_caso_${c.projectId}`} className={cn(secondary, 'self-start')}>
                        {c.live ? s.cases.labels.visit : s.cases.labels.demo} <ArrowUpRight aria-hidden className="size-4" />
                        <span className="sr-only">{`: ${c.client}${uiText.newTab}`}</span>
                      </a>
                    )}
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" aria-labelledby="como-funciona-title" className="scroll-mt-20 border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionHeading id="como-funciona-title" title={s.steps.title} />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.items.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 70} className="border-t border-border pt-4">
                <span aria-hidden className="mono text-sm tabular-nums text-signal">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-semibold">{st.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Duvidas */}
      <section id="duvidas" aria-labelledby="duvidas-title" className="scroll-mt-20 border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <SectionHeading id="duvidas-title" title={s.faq.title} />
          <div className="grid">
            {s.faq.items.map((f) => (
              <details key={f.q} className="group border-t border-foreground/15 last:border-b">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-xl text-muted-foreground transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Orcamento */}
      <section id="orcamento" aria-labelledby="orcamento-title" className="contact-sheet relative overflow-hidden pb-20 pt-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <h2 id="orcamento-title" className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">{s.contact.title}</h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{s.contact.text}</p>
          </Reveal>
          <Reveal delay={150} className="mt-8 flex flex-wrap items-center gap-3">
            {waLink('servicos_final_whatsapp', s.contact.cta, primary)}
            <a href={`mailto:${developerInfo.email}`} data-track="servicos_final_email" className={secondary}>
              <Mail aria-hidden className="size-4 shrink-0" /> {developerInfo.email}
            </a>
          </Reveal>
        </div>
      </section>

      <WhatsappFloat endId="orcamento" />
    </div>
  );
}
