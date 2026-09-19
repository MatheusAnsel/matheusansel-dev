import { motion } from 'framer-motion';
import { certifications, education, experience, experienceContent } from '@/content';
import { SectionHeading } from '@/components/common/SectionHeading';
import { stagger } from '@/components/common/motion';

export function Experience() {
  const EducationIcon = education.icon;
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 lg:px-8 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={experienceContent.eyebrow} title={experienceContent.title} description={experienceContent.description} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {experience.map(({ title, period, description, items, icon: Icon }, i) => (
            <motion.div key={title} {...stagger(i)} className="surface rounded-2xl p-6 card-shadow">
              <div className="inline-flex p-2 rounded-lg bg-secondary text-foreground mb-4">
                <Icon className="size-4" aria-hidden />
              </div>
              <h3 className="text-base font-semibold tracking-tight">{title}</h3>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mt-1.5">{period}</p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{description}</p>
              <ul className="mt-4 space-y-1.5">
                {items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm text-foreground/85">
                    <span className="mt-1.5 size-1 rounded-full bg-foreground shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-lg font-semibold tracking-tight mb-5">{experienceContent.educationLabel}</h3>
          <div className="surface rounded-2xl p-6 card-shadow flex items-start gap-3">
            <div className="p-2 rounded-lg bg-secondary text-foreground">
              <EducationIcon className="size-4" aria-hidden />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h4 className="text-base font-semibold tracking-tight">{education.title}</h4>
                <span className="text-sm text-muted-foreground">{education.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{education.institution}</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-lg font-semibold tracking-tight mb-5">{experienceContent.certificationsTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((c) => (
              <div key={c.title} className="surface rounded-xl p-5 card-shadow">
                <p className="text-sm font-medium leading-snug">{c.title}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {c.issuer}
                  {c.year ? ` · ${c.year}` : ''}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
