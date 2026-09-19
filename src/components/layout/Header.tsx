import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { developerInfo, navLinks, headerCv } from '@/content';
import { cn } from '@/lib/utils';

export function Header() {
  const { isScrolled } = useScrollPosition();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        isScrolled ? 'py-2' : 'py-4'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div
          className={cn(
            'flex items-center justify-between rounded-full pl-5 pr-2 py-2 transition-all',
            isScrolled ? 'surface card-shadow' : 'bg-transparent'
          )}
        >
          <a
            href="#hero"
            className="font-display font-semibold tracking-tight text-sm sm:text-base"
          >
            {developerInfo.name}
          </a>

          <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={headerCv.href}
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-glow transition-colors min-h-11"
            >
              <Download className="size-4" aria-hidden />
              {headerCv.label}
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile"
            className="md:hidden mt-2 surface rounded-2xl p-3 card-shadow flex flex-col"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                {l.name}
              </a>
            ))}
            <a
              href={headerCv.href}
              download
              className="mt-1 px-4 py-3 rounded-lg text-sm font-medium text-primary-foreground bg-primary text-center"
            >
              {headerCv.label}
            </a>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
