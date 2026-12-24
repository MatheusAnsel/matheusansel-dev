import { SectionHeading } from '@/components/common/SectionHeading';
import { CompactProjects } from '@/components/projects/CompactProjects';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { useContent } from '@/hooks/useContent';

// Os 3 primeiros (ordem da vitrine do perfil no GitHub: Oficina, Syre e ITSM) sao linhas grandes com
// captura, ficha tecnica e detalhes; os demais viram cartoes compactos, para a pagina nao ficar longa.
const FEATURED = 3;
export function Projects() {
  const { projects, projectsContent } = useContent();
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading id="projects-title" title={projectsContent.title} description={projectsContent.description} />
      </div>
      <div className="project-list border-b border-foreground/15">
        {projects.slice(0, FEATURED).map((p, i) => (
          <ProjectStage key={p.id} project={p} index={i} total={FEATURED} />
        ))}
      </div>
      <CompactProjects items={projects.slice(FEATURED)} />
      <MoreProjects />
    </section>
  );
}
