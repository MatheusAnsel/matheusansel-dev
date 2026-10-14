import { Github, Linkedin, Mail, Pause, Play } from 'lucide-react';
import { developerInfo, footerText } from '@/content';
import { useBackdropPause } from '@/hooks/useBackdropPause';
import { usePrefersReducedMotion } from '@/hooks/useMotionPrefs';

/** Pausa ou retoma a animacao do fundo. Nao aparece para quem ja pediu menos movimento no sistema. */
function BackdropToggle() {
  const [paused, setPaused] = useBackdropPause();
  const prefersReduced = usePrefersReducedMotion();
  if (prefersReduced) return null;
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      aria-pressed={paused}
      data-track="footer_pausar_fundo"
      className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-11"
    >
      <Icon aria-hidden className="size-4" />
      {paused ? 'Retomar animação do fundo' : 'Pausar animação do fundo'}
    </button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {year} {developerInfo.fullName}. {footerText.copyrightSuffix}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <BackdropToggle />
          <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" data-track="footer_github" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="GitHub (abre em nova aba)"><Github aria-hidden className="size-4" /></a>
          <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" data-track="footer_linkedin" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="LinkedIn (abre em nova aba)"><Linkedin aria-hidden className="size-4" /></a>
          <a href={`mailto:${developerInfo.email}`} data-track="footer_email" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="E-mail"><Mail aria-hidden className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
