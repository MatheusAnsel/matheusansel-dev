import { Github, Linkedin, Mail } from 'lucide-react';
import { useContent } from '@/hooks/useContent';

export function Footer() {
  const { developerInfo, footerText, uiText } = useContent();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {year} {developerInfo.fullName}. {footerText.copyrightSuffix}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" data-track="footer_github" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label={`GitHub${uiText.newTab}`}><Github aria-hidden className="size-4" /></a>
          <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" data-track="footer_linkedin" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label={`LinkedIn${uiText.newTab}`}><Linkedin aria-hidden className="size-4" /></a>
          <a href={`mailto:${developerInfo.email}`} data-track="footer_email" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label={uiText.email}><Mail aria-hidden className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
