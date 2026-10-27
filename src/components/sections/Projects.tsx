import { SectionHeading } from '@/components/common/SectionHeading';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { useContent } from '@/hooks/useContent';

// Todos os projetos sao cartoes (imagem em cima, texto embaixo) numa grade de duas colunas; o
// primeiro da vitrine ocupa a largura toda. Arquitetura e pontos de engenharia ficam recolhidos.
const FEATURED = 0;

export function Projects() {
  const { projects, projectsContent } = useContent();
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
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={`#project-${p.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-foreground/85 hover:border-white hover:text-foreground transition-colors min-h-11"
                >
                  {p.title.split(' — ')[0]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid gap-6 md:grid-cols-2 items-start">
        {projects.map((p, i) => (
          <ProjectStage key={p.id} project={p} index={i} total={projects.length} compact={i >= FEATURED} featured={i === 0} />
        ))}
      </div>
      <MoreProjects />
    </section>
  );
}
