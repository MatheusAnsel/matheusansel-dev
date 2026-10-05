import { ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ciSteps, qualityContent, qualityStats, qualityTools } from '@/content';

export function Quality() {
  return (
    <section id="quality" aria-labelledby="quality-title" className="relative pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading id="quality-title" eyebrow={qualityContent.eyebrow} title={qualityContent.title} description={qualityContent.description} />

        <div className="grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-4 surface card-shadow rounded-2xl p-6 md:p-8">
            <p className="mono text-6xl md:text-7xl font-semibold tracking-tight text-signal tabular-nums">{qualityStats.total}</p>
            <p className="mt-2 text-lg">testes automatizados</p>
            <dl className="mt-6 grid gap-3 text-sm">
              {qualityStats.parts.map((p) => (
                <div key={p.label} className="flex gap-3">
                  <dt className="mono w-10 shrink-0 text-foreground tabular-nums">{p.value}</dt>
                  <dd className="text-muted-foreground leading-snug">{p.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mono mt-6 text-xs text-muted-foreground">Fonte: {qualityStats.source}.</p>
          </Reveal>

          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-3 content-start">
            {qualityTools.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 50} className="rounded-xl surface px-4 py-4">
                <p className="mono text-sm text-foreground">{t.name}</p>
                <p className="mt-1.5 text-sm text-muted-foreground leading-snug">{t.what}</p>
                <p className="eyebrow mt-3">{t.where}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="mt-8">
          <h3 className="eyebrow mb-3">{qualityContent.ciLabel}</h3>
          <ol className="flex flex-wrap items-center gap-2" aria-label="Etapas do pipeline de CI">
            {ciSteps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="mono rounded-lg border border-border bg-card px-3 py-2 text-sm">{s}</span>
                {i < ciSteps.length - 1 && <ChevronRight aria-hidden className="size-4 text-signal" />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
