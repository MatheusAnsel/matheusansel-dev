import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useContent } from '@/hooks/useContent';

export function Experience() {
  const { certifications, education, experience, experienceContent } = useContent();
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading id="experience-title" title={experienceContent.title} description={experienceContent.description} />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <h3 className="eyebrow mb-5">{experienceContent.detailsTitle}</h3>
            <ul className="grid gap-4">
              {experience.map((e) => (
                <Reveal as="li" key={e.title} className="tile px-6 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-medium">{e.title}</h4>
                    <span className="text-sm text-muted-foreground">{e.period}</span>
                  </div>
                  <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">{e.description}</p>
                  <ul className="mt-3 grid gap-1.5 text-[0.9375rem] text-foreground/85 list-disc pl-5 marker:text-signal">
                    {e.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </Reveal>
              ))}
              <Reveal as="li" className="tile px-6 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="font-medium">{education.title}</h4>
                  <span className="text-sm text-muted-foreground">{education.period}</span>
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
                  {c.year && <span className="shrink-0 text-sm text-muted-foreground">{c.year}</span>}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
