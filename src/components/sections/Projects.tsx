import { useRef, useEffect, useState, useCallback } from 'react';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';

/**
 * Projects section — Dennis Snellenberg style: clean text list with title + category/year.
 * On desktop with pointer:fine, hovering a row shows an image preview following the cursor.
 */
export function Projects() {
  const c = useContent();
  const lang = useLang();
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(-1);

  // Move preview to cursor position
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = previewRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX - el.offsetWidth / 2}px, ${e.clientY - el.offsetHeight / 2}px, 0) scale(1)`;
  }, []);

  const onEnter = useCallback((idx: number) => {
    setActiveIdx(idx);
    if (previewRef.current) {
      previewRef.current.style.transform = previewRef.current.style.transform.replace('scale(0)', 'scale(1)');
    }
  }, []);

  const onLeave = useCallback(() => {
    setActiveIdx(-1);
    if (previewRef.current) {
      previewRef.current.style.transform = previewRef.current.style.transform.replace('scale(1)', 'scale(0)');
    }
  }, []);

  // Hide preview on scroll (mobile safety)
  useEffect(() => {
    const hide = () => setActiveIdx(-1);
    window.addEventListener('scroll', hide, { passive: true });
    return () => window.removeEventListener('scroll', hide);
  }, []);

  // Category labels for Dennis-style display
  const categoryFor = (id: string): string => {
    const map: Record<string, { pt: string; en: string }> = {
      oficina: { pt: 'Sistema Web', en: 'Web System' },
      syre: { pt: 'Sistema Financeiro', en: 'Financial System' },
      itsm: { pt: 'Service Desk', en: 'Service Desk' },
      'brasil-econ': { pt: 'Dashboard', en: 'Dashboard' },
      jotajogadbd: { pt: 'Website', en: 'Website' },
      ecanbuy: { pt: 'E-commerce', en: 'E-commerce' },
      barbearia: { pt: 'Plataforma', en: 'Platform' },
    };
    return map[id]?.[lang] ?? 'Web';
  };

  // Only show featured projects (not moreProjects)
  const featured = c.projects;

  return (
    <section id="projects" className="px-6 md:px-12 lg:px-20 py-32">
      <div className="max-w-[90rem] mx-auto">
        <p
          data-reveal
          className="eyebrow mb-4 uppercase tracking-widest"
        >
          {lang === 'en' ? 'Recent work' : 'Trabalho recente'}
        </p>

        <div
          className="project-list"
          onMouseMove={onMouseMove}
        >
          {featured.map((p, i) => (
            <a
              key={p.id}
              href={`#project-${p.id}`}
              data-preview
              data-reveal
              style={{ '--d': `${i * 100}ms` } as React.CSSProperties}
              className="project-row group flex items-center justify-between py-8 md:py-10"
              onMouseEnter={() => onEnter(i)}
              onMouseLeave={onLeave}
              onClick={(e) => {
                e.preventDefault();
                // Scroll to project or open demo
                const demo = p.demo;
                if (demo) window.open(demo, '_blank', 'noopener');
              }}
            >
              <h3 className="project-title text-3xl md:text-5xl lg:text-6xl font-medium tracking-[-0.03em]">
                {p.title}
              </h3>
              <span className="text-sm text-muted-foreground uppercase tracking-wide hidden md:block">
                {categoryFor(p.id)}
              </span>
            </a>
          ))}
        </div>

        {/* Cursor-following preview image (desktop only) */}
        <div
          ref={previewRef}
          className="project-preview"
          style={{ transform: 'translate3d(-100px, -100px, 0) scale(0)' }}
        >
          <div
            className="project-preview-strip"
            style={{ '--idx': activeIdx } as React.CSSProperties}
          >
            {featured.map((p) => (
              <div key={p.id} className="project-preview-item">
                {p.shots?.[0] ? (
                  <img
                    src={p.shots[0].src}
                    alt={p.shots[0].alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-muted-foreground text-sm">
                    {p.title}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
