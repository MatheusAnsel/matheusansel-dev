import { useEffect, useState } from 'react';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';
import { usePage } from '@/hooks/usePage';
import { SERVICES_PATH } from '@/lib/route';

/** Hora no Rio, atualizada a cada meio minuto. So no navegador (vazio no HTML pre-renderizado). */
function useLocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
    const tick = () => setTime(`${fmt.format(new Date())} GMT-3`);
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Footer() {
  const { developerInfo, footerText, uiText, services } = useContent();
  const t = useMotionText();
  const time = useLocalTime();
  // Liga as duas paginas: da Home para os servicos, e dos servicos de volta ao portfolio.
  const other = usePage() === 'services'
    ? { href: '/', label: services.portfolioLink.label, track: 'footer_portfolio' }
    : { href: SERVICES_PATH, label: uiText.servicesLink, track: 'footer_servicos' };
  const year = new Date().getFullYear();
  const label = 'text-xs font-medium uppercase tracking-widest text-muted-foreground';
  return (
    <footer className="contact-footer relative z-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:flex md:gap-12">
          <div className="min-w-0">
            <p className={label}>{t.place}</p>
            <p className="mt-2 text-sm">{developerInfo.location}</p>
          </div>
          <div className="min-w-0">
            <p className={label}>{t.localTime}</p>
            <p className="mt-2 min-h-5 whitespace-nowrap text-sm tabular-nums">{time}</p>
          </div>
        </div>
        <div>
          <p className={label}>{t.socials}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" data-track="footer_github" className="link-underline inline-flex min-h-11 items-center">GitHub<span className="sr-only">{uiText.newTab}</span></a>
            <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" data-track="footer_linkedin" className="link-underline inline-flex min-h-11 items-center">LinkedIn<span className="sr-only">{uiText.newTab}</span></a>
            <a href={`mailto:${developerInfo.email}`} data-track="footer_email" className="link-underline inline-flex min-h-11 items-center">{uiText.email}</a>
            <a href={other.href} data-track={other.track} className="link-underline inline-flex min-h-11 items-center">{other.label}</a>
          </div>
        </div>
      </div>
      <p className="mx-auto max-w-6xl text-balance px-6 pb-8 text-xs text-muted-foreground lg:px-8">
        © {year} {developerInfo.fullName}. {footerText.copyrightSuffix}
      </p>
    </footer>
  );
}
