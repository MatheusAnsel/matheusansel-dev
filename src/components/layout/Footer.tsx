import { useEffect, useState } from 'react';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';

/**
 * Footer — Dennis Snellenberg style: local time on the left, "Located in Rio de Janeiro"
 * on the right, with social links.
 */
export function Footer() {
  const c = useContent();
  const lang = useLang();
  const [time, setTime] = useState(() => formatTime());

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="contact-footer px-6 md:px-12 lg:px-20 py-8 text-foreground">
      <div className="max-w-[90rem] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left: local time */}
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
              {lang === 'en' ? 'Local time' : 'Horario local'}
            </p>
            <p className="text-sm font-medium text-foreground tabular-nums">{time}</p>
          </div>

          {/* Center: socials */}
          <div className="flex gap-6">
            {[
              { label: 'GitHub', href: c.developerInfo.socials.github },
              { label: 'LinkedIn', href: c.developerInfo.socials.linkedin },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {s.label}
              </a>
            ))}
            <a
              href={`mailto:${c.developerInfo.email}`}
              className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Email
            </a>
          </div>

          {/* Right: location */}
          <div className="md:text-right">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
              {lang === 'en' ? 'Located in' : 'Localizado em'}
            </p>
            <p className="text-sm font-medium text-foreground">
              Rio de Janeiro, {lang === 'en' ? 'Brazil' : 'Brasil'}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-foreground/10">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {c.developerInfo.name}. {c.footerText.copyrightSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}

function formatTime(): string {
  try {
    return new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo',
    }) + ' GMT-3';
  } catch {
    return '';
  }
}
