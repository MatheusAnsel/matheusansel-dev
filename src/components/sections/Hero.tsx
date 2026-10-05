import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { developerInfo, heroContent } from '@/content';
import { LayerStack } from '@/components/common/LayerStack';
import { Reveal } from '@/components/common/Reveal';
import type { Layer } from '@/content';

// Camadas de um sistema completo, da interface a infraestrutura. So tecnologias que o README
// do perfil lista; a prova de uso de cada uma esta na secao Stack.
const heroLayers: Layer[] = [
  { label: 'Frontend', tech: ['React', 'Next.js', 'TypeScript'] },
  { label: 'API', tech: ['Node.js', 'Express', 'REST', 'JWT'] },
  { label: 'Segurança', tech: ['bcrypt', 'Helmet', 'Rate limiting', 'RLS'] },
  { label: 'Dados', tech: ['PostgreSQL', 'Prisma', 'Migrations'] },
  { label: 'Infraestrutura', tech: ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Supabase'] },
];

const secondary =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary hover:border-signal/40 transition-colors min-h-11';

export function Hero() {
  const { ctas, proof } = heroContent;
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 pointer-events-none" />
      <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: 'var(--gradient-fade)' }} />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-start gap-2.5 px-3 py-1.5 mb-7 rounded-2xl surface text-xs sm:text-[0.8125rem] text-muted-foreground leading-snug max-w-xl">
                <span aria-hidden className="pulse-dot mt-1 size-2 shrink-0 rounded-full bg-signal" />
                {heroContent.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1 id="hero-title" className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.02]">
                {developerInfo.firstName} <span className="text-muted-foreground/70">{developerInfo.lastName}</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-5 text-xl md:text-2xl text-foreground/90">{developerInfo.role}</p>
              <p className="mono mt-2 text-sm md:text-base text-signal">{developerInfo.stackLine.join(' · ')}</p>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">{developerInfo.heroIntro}</p>
            </Reveal>

            <Reveal delay={240} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={ctas.projects.href}
                data-track="hero_explorar_projetos"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-signal text-signal-foreground font-semibold hover:brightness-110 transition min-h-12"
              >
                {ctas.projects.label}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={ctas.github.href} target="_blank" rel="noreferrer" data-track="hero_github" className={secondary}>
                <Github aria-hidden className="size-4" /> {ctas.github.label}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a href={ctas.linkedin.href} target="_blank" rel="noreferrer" data-track="hero_linkedin" className={secondary}>
                <Linkedin aria-hidden className="size-4" /> {ctas.linkedin.label}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a href={ctas.cv.href} download data-track="hero_cv" className={secondary}>
                <Download aria-hidden className="size-4" /> {ctas.cv.label}
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <LayerStack layers={heroLayers} label={heroContent.layersLabel} variant="hero" scope="#hero" />
          </div>
        </div>

        <Reveal as="ul" delay={120} className="mt-14 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {proof.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group block h-full rounded-xl surface px-4 py-3.5 hover:border-signal/40 transition-colors"
              >
                <span className="eyebrow group-hover:!text-signal transition-colors">{item.label}</span>
                <span className="mt-1.5 block text-sm text-foreground/90 leading-snug">{item.text}</span>
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
