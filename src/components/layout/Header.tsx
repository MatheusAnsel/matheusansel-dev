import { useCallback, useEffect, useRef, useState } from 'react';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';
import { toggleLang } from '@/lib/lang';

/**
 * Header — Dennis Snellenberg style: minimal top bar with name on left,
 * nav links on right (hidden on mobile), round menu button that appears on scroll,
 * and a side panel with navigation.
 */
export function Header() {
  const c = useContent();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Track scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Lock body scroll when panel is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  // Simplified nav: just Projects and Contact
  const navItems = [
    { name: lang === 'en' ? 'Projects' : 'Projetos', href: '#projects' },
    { name: lang === 'en' ? 'Contact' : 'Contato', href: '#contact' },
  ];

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-50 px-6 md:px-12 lg:px-20 py-6 flex items-center justify-between mix-blend-difference">
        <a
          href="#hero"
          className="text-sm font-medium text-white uppercase tracking-wide"
        >
          {c.developerInfo.name}
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label={c.uiText.navMain}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-dot text-sm text-white/80 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="text-sm text-white/60 hover:text-white transition-colors uppercase"
            aria-label={c.uiText.language.switchTo}
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
        </nav>
      </header>

      {/* Round menu button — appears on scroll or always on mobile */}
      <button
        onClick={() => setOpen(!open)}
        className={`menu-button fixed top-6 right-6 md:right-12 lg:right-20 z-[60] flex h-12 w-12 items-center justify-center rounded-full ${
          open ? 'bg-foreground text-background' : 'bg-foreground/90 text-background'
        } ${scrolled || open ? 'scale-100 visible' : 'md:scale-0 md:invisible scale-100 visible'}`}
        aria-label={open ? c.uiText.closeMenu : c.uiText.openMenu}
        aria-expanded={open}
      >
        <span className={`menu-lines bg-current ${open ? 'is-open' : ''}`} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[55] bg-black/50"
          onClick={close}
          aria-hidden
        />
      )}

      {/* Side panel */}
      <div
        ref={panelRef}
        className={`side-panel fixed top-0 right-0 z-[58] h-full w-[min(90vw,480px)] bg-[#1C1D20] text-white flex flex-col justify-between p-12 ${
          open ? 'is-open' : ''
        }`}
        role="dialog"
        aria-modal={open}
        aria-label={lang === 'en' ? 'Navigation' : 'Navegacao'}
      >
        <div>
          <p className="eyebrow uppercase tracking-widest mb-8">
            {lang === 'en' ? 'Navigation' : 'Navegacao'}
          </p>
          <nav className="flex flex-col gap-2">
            {[
              { name: lang === 'en' ? 'Home' : 'Inicio', href: '#hero' },
              ...navItems,
            ].map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className="panel-link text-4xl md:text-5xl font-medium tracking-[-0.03em] text-white/80 hover:text-white"
                style={{ '--i': i } as React.CSSProperties}
                onClick={close}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow uppercase tracking-widest mb-3">
              {lang === 'en' ? 'Socials' : 'Redes'}
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { label: 'GitHub', href: c.developerInfo.socials.github },
                { label: 'LinkedIn', href: c.developerInfo.socials.linkedin },
              ].map((s, i) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-link link-underline text-base text-white/60 hover:text-white"
                  style={{ '--i': i + 3 } as React.CSSProperties}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <button
            onClick={() => { toggleLang(); close(); }}
            className="panel-link text-sm text-white/50 hover:text-white uppercase tracking-wide self-start"
            style={{ '--i': 6 } as React.CSSProperties}
          >
            {lang === 'pt' ? 'English' : 'Portugues'}
          </button>
        </div>
      </div>
    </>
  );
}
