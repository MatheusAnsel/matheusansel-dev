import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { projects, securityContent, securityStages } from '@/content';

const telecall = projects.find((p) => p.id === 'telecall')!;

/** O caminho de uma requisicao ate o banco, e onde cada protecao foi de fato aplicada. */
export function SecurityLayer() {
  return (
    <section id="security" aria-labelledby="security-title" className="relative pt-24 md:pt-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading id="security-title" eyebrow={securityContent.eyebrow} title={securityContent.title} description={securityContent.description} />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ol className="lg:col-span-7" aria-label="Etapas de proteção, da requisição ao banco de dados">
            {securityStages.map((stage, i) => (
              <li key={stage.id}>
                <Reveal delay={i * 60} className="surface card-shadow rounded-xl border-l-2 border-l-signal/60 px-4 py-4 sm:px-5">
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-xs text-signal tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="eyebrow !text-foreground/90">{stage.title}</h3>
                  </div>
                  <ul className="mt-3 grid gap-2">
                    {stage.items.map((it) => (
                      <li key={it.concept} className="flex items-start justify-between gap-4 text-sm">
                        <span className="text-foreground/90 leading-snug">{it.concept}</span>
                        <span className="mono shrink-0 rounded-md border border-border px-2 py-0.5 text-[0.6875rem] text-muted-foreground">{it.where}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                {i < securityStages.length - 1 && (
                  <span className="spine" aria-hidden style={{ '--sd': `${i * 0.45}s` } as CSSProperties} />
                )}
              </li>
            ))}
          </ol>

          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 surface card-shadow rounded-2xl p-6">
            <p className="eyebrow">Caso real</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">Auditoria do Telecall</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Revisei um projeto acadêmico em PHP e MySQL e corrigi cinco classes de vulnerabilidade:
            </p>
            <ul className="mt-4 grid gap-2 text-sm">
              {telecall.findings!.map((f) => (
                <li key={f.before} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
                  <span className="text-foreground/90">{f.after}</span>
                </li>
              ))}
            </ul>
            <a
              href={securityContent.telecallLink.href}
              data-track="seguranca_telecall"
              className="mt-6 inline-flex items-center gap-2 rounded-full surface px-5 py-3 text-sm font-medium hover:border-signal/40 hover:text-signal transition-colors min-h-11"
            >
              {securityContent.telecallLink.label} <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
