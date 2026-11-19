import { SectionHeading } from '@/components/common/SectionHeading';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { useContent } from '@/hooks/useContent';

// Os projetos sao uma lista de linhas grandes, cada uma com a captura real a vista.
export function Projects() {
  const { projects, projectsContent } = useContent();
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading id="projects-title" title={projectsContent.title} description={projectsContent.description} />
      </div>
      <div className="project-list border-b border-white/15">
        {projects.map((p, i) => (
          <ProjectStage key={p.id} project={p} index={i} total={projects.length} />
        ))}
      </div>
      <MoreProjects />
    </section>
  );
}
