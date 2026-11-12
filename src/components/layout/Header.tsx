import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useActiveSection';
import { navSectionIds, navHrefFor } from '@/content';
import { useContent } from '@/hooks/useContent';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { cn } from '@/lib/utils';

export function Header() {
  const { developerInfo, navLinks, headerCv, uiText } = useContent();
  const { isScrolled } = useScrollPosition();
  const activeHref = navHrefFor(useActiveSection(navSectionIds));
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
            'relative flex items-center justify-between rounded-full pl-5 pr-2 py-2 transition-colors duration-300',
            isScrolled ? 'bg-background/95 border border-border' : 'bg-transparent border border-transparent',
          )}
        >
          <a href="#hero" className="font-bold tracking-tight text-sm sm:text-base">
            {developerInfo.name}
          </a>

          <nav aria-label={uiText.navMain} className="hidden md:flex items-center gap-1">
            {navLinks.filter((l) => l.href !== '#contact').map((l) => {
              const current = activeHref === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm transition-colors',
                    current ? 'text-signal' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {l.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <a
              href={headerCv.href}
              data-track="header_cv"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full surface text-sm hover:border-signal/40 transition-colors min-h-11"
            >
              <Download aria-hidden className="size-4" />
              {headerCv.label}
            </a>
            <a
              href="#contact"
              data-track="header_contato"
              data-magnetic=""
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/85 min-h-11"
            >
              {uiText.contactButton}
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center"
              aria-label={open ? uiText.closeMenu : uiText.openMenu}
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
          <nav id="menu-mobile" aria-label="Mobile" className="md:hidden mt-2 surface rounded-lg p-3 flex flex-col">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={activeHref === l.href ? 'location' : undefined}
                style={{ '--i': i } as CSSProperties}
                className="menu-item px-4 py-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary aria-[current=location]:text-signal"
              >
                {l.name}
              </a>
            ))}
            <a
              href={headerCv.href}
              data-track="header_cv_mobile"
              style={{ '--i': navLinks.length } as CSSProperties}
              className="menu-item mt-1 px-4 py-3 rounded-lg text-sm font-medium surface text-center"
            >
              {headerCv.label}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
