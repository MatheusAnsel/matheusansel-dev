import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Download } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useActiveSection';
import { navSectionIds, navHrefFor } from '@/content';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { cn } from '@/lib/utils';

// Some da barra quando a pessoa sai do topo; no lugar entra o botao redondo do menu.
const fade = 'transition-[opacity,transform,visibility] duration-500';
const gone = 'invisible -translate-y-3 opacity-0';

/**
 * No topo da pagina: nome, links e botoes numa barra transparente. Depois de rolar, a barra some e
 * fica so um botao redondo (e a chave de idioma), que abre o menu lateral: um painel branco que
 * desliza da direita com a borda curva. No celular o botao redondo aparece desde o inicio.
 */
export function Header() {
  const { developerInfo, navLinks, headerCv, uiText } = useContent();
  const t = useMotionText();
  const { isScrolled } = useScrollPosition();
  const activeHref = navHrefFor(useActiveSection(navSectionIds));
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    panel.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const hide = isScrolled || open;
  const socials = [
    { label: 'GitHub', href: developerInfo.socials.github, track: 'menu_github' },
    { label: 'LinkedIn', href: developerInfo.socials.linkedin, track: 'menu_linkedin' },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4 lg:px-8">
          <a href="#hero" className={cn('text-sm font-bold tracking-tight sm:text-base', fade, hide && gone)}>
            {developerInfo.name}
          </a>

          <nav aria-label={uiText.navMain} className={cn('hidden items-center gap-1 md:flex', fade, hide && gone)}>
            {navLinks.filter((l) => l.href !== '#contact').map((l) => {
              const current = activeHref === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={current ? 'location' : undefined}
                  className={cn('nav-dot rounded-full px-3 py-1.5 text-sm transition-colors', current ? 'text-signal' : 'text-muted-foreground hover:text-foreground')}
                >
                  {l.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={headerCv.href}
              data-track="header_cv"
              className={cn('fill-hover hidden min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm lg:inline-flex', fade, hide && gone)}
            >
              <Download aria-hidden className="size-4" />
              {headerCv.label}
            </a>
            <a
              href="#contact"
              data-track="header_contato"
              data-magnetic=""
              className={cn('hidden min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/85 sm:inline-flex', fade, hide && gone)}
            >
              {uiText.contactButton}
            </a>
            <LanguageToggle />
            <button
              ref={button}
              type="button"
              onClick={() => setOpen(!open)}
              data-magnetic=""
              className={cn(
                'menu-button relative z-[60] inline-flex size-12 items-center justify-center rounded-full',
                open ? 'bg-black text-white' : 'bg-white text-black',
                !isScrolled && !open && 'md:pointer-events-none md:invisible md:scale-0',
              )}
              aria-label={open ? t.closeMenu : t.openMenu}
              aria-expanded={open}
              aria-controls="menu-lateral"
            >
              <span aria-hidden className={cn('menu-lines', open && 'is-open')} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn('fixed inset-0 z-40 bg-black/50 transition-opacity duration-500', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
      />
      <div
        ref={panel}
        id="menu-lateral"
        aria-hidden={!open}
        {...(open ? {} : { inert: '' })}
        className={cn('side-panel fixed inset-y-0 right-0 z-[45] flex w-full flex-col bg-white px-8 pb-10 pt-28 text-black sm:w-[30rem] sm:px-14', open && 'is-open')}
      >
        <p className="border-b border-black/15 pb-4 text-xs font-medium uppercase tracking-widest text-black/50">{t.navigation}</p>
        <nav aria-label={t.navigation} className="mt-8 flex flex-col gap-1">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={activeHref === l.href ? 'location' : undefined}
              style={{ '--i': i } as CSSProperties}
              className="panel-link text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {l.name}
            </a>
          ))}
        </nav>
        <div className="mt-auto">
          <p className="text-xs font-medium uppercase tracking-widest text-black/50">{t.socials}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-track={s.track} className="link-underline">
                {s.label}
                <span className="sr-only">{uiText.newTab}</span>
              </a>
            ))}
            <a href={headerCv.href} onClick={() => setOpen(false)} data-track="header_cv_mobile" className="link-underline">
              {headerCv.label}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
