import { SectionHeading } from '@/components/common/SectionHeading';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { projects, projectsContent, syncedAt } from '@/content';

// Os dois primeiros sao os de maior peso (cliente real em producao e o sistema com 280 testes) e
// ficam abertos por inteiro; os demais viram cartoes curtos com o detalhe recolhido.
const FEATURED = 2;

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-24 md:pt-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          id="projects-title"
          title={projectsContent.title}
          description={projectsContent.description}
        />
        <nav aria-label={projectsContent.indexLabel} className="-mt-4 mb-14 md:mb-16">
          <ol className="flex flex-wrap gap-2">
            {projects.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#project-${p.id}`}
                  className="inline-flex items-center gap-2 rounded-md surface px-3.5 py-2 text-sm hover:border-signal/40 hover:text-signal transition-colors min-h-11"
                >
                  <span className="mono text-xs text-signal tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {p.title.split(' — ')[0]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {syncedAt && (
          <p className="mono -mt-6 mb-10 text-xs text-muted-foreground">
            {projectsContent.syncedLabel}{' '}
            <time dateTime={syncedAt}>{new Date(syncedAt).toLocaleDateString('pt-BR')}</time>.
          </p>
        )}
      </div>
      {projects.map((p, i) => (
        <ProjectStage key={p.id} project={p} index={i} total={projects.length} compact={i >= FEATURED} />
      ))}
      <MoreProjects />
    </section>
  );
}
