import { ArrowUpRight, Github } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';
import { EN_PROJECTS_PATH, PROJECTS_PATH } from '@/lib/route';
import { testsOf } from '@/content/me';
import { projects as ptProjects } from '@/content/projects';

export function FeaturedProjects() {
  const { projects, projectsContent } = useContent();
  const lang = useLang();
  return (
    <section id="projects" aria-labelledby="featured-projects-title" className="border-t border-foreground/15 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="featured-projects-title" className="text-3xl font-bold tracking-tight md:text-5xl">{projectsContent.title}</h2>
          <a
            href={lang === 'en' ? EN_PROJECTS_PATH : PROJECTS_PATH}
            data-track="home_projetos_ver_mais"
            className="inline-flex items-center gap-3 rounded-full border border-foreground/25 px-5 py-3 font-semibold transition-colors hover:border-signal/70 hover:text-signal"
          >
            <span className="flex flex-col items-start leading-tight">
              <span>{lang === 'en' ? 'View more projects' : 'Ver mais projetos'}</span>
              <span className="mt-1 text-xs font-normal text-muted-foreground">
                {lang === 'en' ? 'Full project catalog' : 'Catálogo completo'}
              </span>
            </span>
            <ArrowUpRight aria-hidden className="size-5" />
          </a>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => {
            const pt = ptProjects.find((p) => p.id === project.id);
            const tests = pt ? testsOf(pt) : undefined;
            const shot = project.shots?.[0];
            return (
              <article key={project.id} id={`project-${project.id}`} className="flex min-w-0 flex-col rounded-2xl border border-foreground/15 p-5">
                {shot && (
                  <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-xl object-cover object-top" />
                )}
                <h3 className="mt-5 text-xl font-bold">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.pitch}</p>
                <p className="mt-4 text-xs leading-relaxed text-foreground/80">{project.stack.join(' · ')}</p>
                {project.id === 'syre' && tests && (
                  <p className="mt-3 text-xs font-medium text-signal">{tests.total} testes automatizados</p>
                )}
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ink-foreground">
                      {projectsContent.labels.demo} <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/25 px-4 py-2 text-sm font-medium">
                      <Github aria-hidden className="size-4" /> {projectsContent.labels.repo}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
