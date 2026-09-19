import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { developerInfo, heroContent } from '@/content';
import { HeroBackdrop } from '@/components/hero/HeroBackdrop';

const secondary =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11';

export function Hero() {
  const { ctas } = heroContent;
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden noise">
      <HeroBackdrop />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--gradient-fade)' }} />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full surface text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-foreground animate-ping opacity-40" />
              <span className="relative rounded-full size-2 bg-foreground" />
            </span>
            {heroContent.eyebrow}
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.02]">
            {developerInfo.firstName} <span className="text-muted-foreground/70">{developerInfo.lastName}</span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-foreground/90 font-light max-w-2xl">{developerInfo.role}</p>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">{developerInfo.heroIntro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={ctas.projects.href}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-all min-h-11"
            >
              {ctas.projects.label}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={ctas.github.href} target="_blank" rel="noreferrer" className={secondary}>
              <Github className="size-4" /> {ctas.github.label}
            </a>
            <a href={ctas.linkedin.href} target="_blank" rel="noreferrer" className={secondary}>
              <Linkedin className="size-4" /> {ctas.linkedin.label}
            </a>
            <a href={ctas.cv.href} download className={secondary}>
              <Download className="size-4" /> {ctas.cv.label}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
