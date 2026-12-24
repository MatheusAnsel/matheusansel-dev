import { ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { Reveal } from '@/components/common/Reveal';

const secondary =
  'fill-hover inline-flex items-center gap-2 px-5 py-3 rounded-full border border-foreground/25 font-medium min-h-11';

const iconLink =
  'inline-flex items-center justify-center size-11 rounded-full text-muted-foreground hover:text-signal hover:bg-secondary transition-colors';

export function Hero() {
  const { developerInfo, heroContent, uiText } = useContent();
  const { ctas } = heroContent;
  const name = `${developerInfo.firstName} ${developerInfo.lastName}`;

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto max-w-[980px] px-[22px] pb-20 pt-24 sm:pb-24 sm:pt-28 lg:min-h-[520px] lg:pb-28 lg:pt-32">
        <Reveal delay={100} className="max-w-3xl">
          <p className="eyebrow mb-6">{developerInfo.role}</p>
          <h1 id="hero-title" className="text-balance text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <span className="sr-only">{name} — </span>
            Faça seu melhor como engenheiro de software.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {developerInfo.heroIntro}
          </p>
          <p className="mt-4 text-sm font-medium text-muted-foreground">{developerInfo.stackLine.join(' · ')}</p>
        </Reveal>

        <Reveal delay={200} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={ctas.projects.href}
            data-track="hero_explorar_projetos"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground hover:bg-ink/85"
          >
            {ctas.projects.label}
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href={ctas.cv.href} data-track="hero_cv" className={secondary}>
            <FileText aria-hidden className="size-4" /> {ctas.cv.label}
          </a>
          <span className="flex items-center gap-1 sm:ml-1">
            <a href={ctas.github.href} target="_blank" rel="noreferrer" data-track="hero_github" className={iconLink} aria-label={`${ctas.github.label}${uiText.newTab}`}>
              <Github aria-hidden className="size-5" />
            </a>
            <a href={ctas.linkedin.href} target="_blank" rel="noreferrer" data-track="hero_linkedin" className={iconLink} aria-label={`${ctas.linkedin.label}${uiText.newTab}`}>
              <Linkedin aria-hidden className="size-5" />
            </a>
          </span>
        </Reveal>
        {/* Retrato preservado desativado nesta composição:
        <img src="/about/matheus-ansel-1254.webp" alt={t.portrait(developerInfo.name)} /> */}
      </div>
    </section>
  );
}
