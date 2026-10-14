import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useActiveSection';
import { developerInfo, navLinks, headerCv } from '@/content';
import { cn } from '@/lib/utils';

const sectionIds = navLinks.map((l) => l.href.slice(1));

export function Header() {
  const { isScrolled } = useScrollPosition();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  // Progresso de leitura da pagina: uma linha fina, atualizada sem re-render.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-[padding] duration-300', isScrolled ? 'py-2' : 'py-4')}>
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div
          className={cn(
            'relative flex items-center justify-between rounded-md pl-4 pr-2 py-2 transition-colors duration-300',
            isScrolled ? 'bg-background/95 border border-border' : 'bg-transparent border border-transparent',
          )}
        >
          <a href="#hero" className="font-display font-semibold tracking-tight text-sm sm:text-base">
            {developerInfo.name}
          </a>

          <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
            {navLinks.filter((l) => l.href !== '#contact').map((l) => {
              const current = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-sm transition-colors',
                    current ? 'text-signal' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {l.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={headerCv.href}
              download
              data-track="header_cv"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-md surface text-sm hover:border-signal/40 transition-colors min-h-11"
            >
              <Download aria-hidden className="size-4" />
              {headerCv.label}
            </a>
            <a
              href="#contact"
              data-track="header_contato"
              className="inline-flex items-center px-4 py-2 rounded-md bg-signal text-signal-foreground text-sm font-semibold hover:brightness-110 transition min-h-11"
            >
              Contato
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>

          {isScrolled && (
            <div aria-hidden className="absolute inset-x-6 -bottom-px h-px overflow-hidden">
              <div ref={bar} className="h-full origin-left bg-signal/70" style={{ transform: 'scaleX(0)' }} />
            </div>
          )}
        </div>

        {open && (
          <nav id="menu-mobile" aria-label="Mobile" className="md:hidden mt-2 surface rounded-lg p-3 card-shadow flex flex-col">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.href.slice(1) ? 'location' : undefined}
                className="px-4 py-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary aria-[current=location]:text-signal"
              >
                {l.name}
              </a>
            ))}
            <a
              href={headerCv.href}
              download
              data-track="header_cv_mobile"
              className="mt-1 px-4 py-3 rounded-lg text-sm font-medium surface text-center"
            >
              {headerCv.label}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
