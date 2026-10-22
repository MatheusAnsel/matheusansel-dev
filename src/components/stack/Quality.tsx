import { ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { ciSteps, qualityContent, qualityStats, qualityTools } from '@/content';

/** Testes, dentro de "Como construo": o numero do Syre, as ferramentas e o pipeline. */
export function Quality() {
  return (
    <Reveal as="div" id="quality" aria-labelledby="quality-title" className="scroll-mt-28 surface rounded-md p-6 md:p-7">
      <h3 id="quality-title" className="text-2xl font-semibold tracking-tight">{qualityContent.title}</h3>
      <div className="mt-4 flex items-baseline gap-3">
        <p className="font-display text-5xl font-semibold tracking-tight tabular-nums">{qualityStats.total}</p>
        <p className="text-base">testes automatizados no Syre</p>
      </div>
      <dl className="mt-3 grid gap-1.5 text-sm">
        {qualityStats.parts.map((p) => (
          <div key={p.label} className="flex gap-3">
            <dt className="w-10 shrink-0 font-medium tabular-nums">{p.value}</dt>
            <dd className="text-muted-foreground leading-snug">{p.label}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 grid gap-2 text-sm">
        {qualityTools.map((t) => (
          <li key={t.name} className="flex items-start justify-between gap-4">
            <span className="leading-snug"><span className="font-medium text-foreground">{t.name}</span><span className="text-muted-foreground">: {t.what}</span></span>
            <span className="shrink-0 max-w-[40%] text-right text-xs text-muted-foreground">{t.where}</span>
          </li>
        ))}
      </ul>
      <ol className="mt-6 flex flex-wrap items-center gap-2" aria-label={qualityContent.ciLabel}>
        {ciSteps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">{s}</span>
            {i < ciSteps.length - 1 && <ChevronRight aria-hidden className="size-4 text-signal" />}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
