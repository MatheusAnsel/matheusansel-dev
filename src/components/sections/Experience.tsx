import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { GithubActivity } from '@/components/sections/GithubActivity';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { certifications, education, experience, experienceContent, timeline } from '@/content';

export function Experience() {
  const railRef = useScrollProgress<HTMLOListElement>();
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading id="experience-title" eyebrow={experienceContent.eyebrow} title={experienceContent.title} description={experienceContent.description} />

        <ol ref={railRef} className="rail grid gap-10 pl-6 md:pl-10">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 60} className="relative">
              <span aria-hidden className="absolute -left-[1.72rem] md:-left-[2.72rem] top-1.5 size-2.5 rounded-full bg-background ring-2 ring-signal" />
              <p className="mono text-sm text-signal tabular-nums">{t.year}</p>
              <h3 className="mt-1 text-xl md:text-2xl font-semibold tracking-tight">{t.title}</h3>
              <p className="mt-2 max-w-2xl text-muted-foreground leading-relaxed">{t.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <h3 className="eyebrow mb-5">{experienceContent.detailsTitle}</h3>
            <ul className="grid gap-4">
              {experience.map((e) => (
                <Reveal as="li" key={e.title} className="surface rounded-xl px-5 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-medium">{e.title}</h4>
                    <span className="mono text-xs text-muted-foreground">{e.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{e.description}</p>
                  <ul className="mt-3 grid gap-1 text-sm text-foreground/85 list-disc pl-5 marker:text-signal">
                    {e.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </Reveal>
              ))}
              <Reveal as="li" className="surface rounded-xl px-5 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="font-medium">{education.title}</h4>
                  <span className="mono text-xs text-muted-foreground">{education.period}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{education.institution}</p>
              </Reveal>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5">{experienceContent.certificationsTitle}</h3>
            <ul className="grid gap-3">
              {certifications.map((c) => (
                <Reveal as="li" key={c.title} className="flex items-start justify-between gap-4 border-b border-border pb-3 text-sm">
                  <span>
                    <span className="text-foreground/90">{c.title}</span>
                    <span className="block text-muted-foreground">{c.issuer}</span>
                  </span>
                  {c.year && <span className="mono shrink-0 text-xs text-muted-foreground">{c.year}</span>}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <GithubActivity />
      </div>
    </section>
  );
}
