import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useActiveSection';
import { navSectionIds, navHrefFor } from '@/content';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { usePage } from '@/hooks/usePage';
import { SERVICES_PATH } from '@/lib/route';
import { cn } from '@/lib/utils';

// Some da barra quando a pessoa sai do topo; no lugar entra o botao redondo do menu.
const fade = 'transition-[opacity,transform,visibility] duration-500';
const gone = 'invisible -translate-y-3 opacity-0';

/**
 * No topo da pagina: nome, links e botoes numa barra transparente. Depois de rolar, a barra some e
 * fica so um botao redondo (e a chave de idioma), que abre o menu lateral: um painel branco que
 * desliza da direita com a borda curva. No celular o botao redondo aparece desde o inicio.
 * Em /servicos o menu troca para as secoes daquela pagina, o botao do topo pede orcamento e o
 * painel leva de volta ao portfolio.
 */
export function Header() {
  const { developerInfo, navLinks: homeLinks, headerCv, uiText, services } = useContent();
  const t = useMotionText();
  const { isScrolled } = useScrollPosition();
  const isServices = usePage() === 'services';
  const navLinks = isServices ? [...services.nav, { name: services.headerCta, href: '#orcamento' }] : homeLinks;
  // Em /servicos o topo (#hero) nao tem item no menu: entra na lista so para nada ficar ativo nele.
  const sectionIds = isServices ? ['hero', ...services.nav.map((l) => l.href.slice(1))] : navSectionIds;
  const activeId = useActiveSection(sectionIds);
  const activeHref = isServices ? `#${activeId}` : navHrefFor(activeId);
  const topButton = isServices
    ? { href: '#orcamento', label: services.headerCta, track: 'header_servicos_orcamento' }
    : { href: '#contact', label: uiText.contactButton, track: 'header_contato' };
  const panelLink = isServices
    ? { href: services.portfolioLink.href, label: services.portfolioLink.label, track: 'header_portfolio_mobile' }
    : { href: headerCv.href, label: headerCv.label, track: 'header_cv_mobile' };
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
      <header className="sticky inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[52px] max-w-[980px] items-center justify-between gap-3 px-[22px]">
          <a href={isServices ? '/' : '#hero'} className={cn('text-sm font-bold tracking-tight sm:text-base', fade, hide && gone)}>
            {developerInfo.name}
          </a>

          {/* Links do menu so a partir de 1024 px: no tablet eles quebravam em duas linhas. */}
          <nav aria-label={uiText.navMain} className={cn('hidden items-center gap-1 lg:flex', fade, hide && gone)}>
            {navLinks.filter((l) => l.href !== topButton.href).map((l) => {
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
            {/* Da Home para /servicos: separado das secoes por um traco, porque leva a outra pagina. */}
            {!isServices && (
              <a
                href={SERVICES_PATH}
                data-track="header_servicos"
                className="ml-1 border-l border-foreground/20 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {uiText.servicesLink}
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={topButton.href}
              data-track={topButton.track}
              className={cn('hidden min-h-11 items-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ink-foreground hover:bg-ink/85 sm:inline-flex', fade, hide && gone)}
            >
              {topButton.label}
            </a>
            <LanguageToggle />
            <ThemeToggle />
            <button
              ref={button}
              type="button"
              onClick={() => setOpen(!open)}
              className={cn(
                'menu-button relative z-[60] inline-flex size-12 items-center justify-center rounded-full',
                open ? 'bg-ink-foreground text-ink' : 'bg-ink text-ink-foreground',
                !isScrolled && !open && 'lg:pointer-events-none lg:invisible lg:scale-0',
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
        className={cn('side-panel fixed inset-y-0 right-0 z-[45] flex w-full flex-col bg-ink px-8 pb-10 pt-28 text-ink-foreground sm:w-[30rem] sm:px-14', open && 'is-open')}
      >
        <p className="border-b border-ink-foreground/15 pb-4 text-xs font-medium uppercase tracking-widest text-ink-foreground/50">{t.navigation}</p>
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
          {!isServices && (
            <a
              href={SERVICES_PATH}
              onClick={() => setOpen(false)}
              data-track="header_servicos_mobile"
              style={{ '--i': navLinks.length } as CSSProperties}
              className="panel-link mt-4 border-t border-ink-foreground/15 pt-4 text-2xl font-semibold tracking-tight text-ink-foreground/70 sm:text-3xl"
            >
              {uiText.servicesLink}
            </a>
          )}
        </nav>
        <div className="mt-auto">
          <p className="text-xs font-medium uppercase tracking-widest text-ink-foreground/50">{t.socials}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-track={s.track} className="link-underline">
                {s.label}
                <span className="sr-only">{uiText.newTab}</span>
              </a>
            ))}
            <a href={panelLink.href} onClick={() => setOpen(false)} data-track={panelLink.track} className="link-underline">
              {panelLink.label}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
