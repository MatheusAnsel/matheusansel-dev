import { Github, Linkedin, Mail } from 'lucide-react';
import { developerInfo, footerText } from '@/content';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {year} {developerInfo.fullName}. {footerText.copyrightSuffix}
        </p>
        <div className="flex items-center gap-1">
          <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="GitHub"><Github className="size-4" /></a>
          <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="LinkedIn"><Linkedin className="size-4" /></a>
          <a href={`mailto:${developerInfo.email}`} className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="Email"><Mail className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
