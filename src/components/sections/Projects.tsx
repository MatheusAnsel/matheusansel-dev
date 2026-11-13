import { useRef } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectPreview } from '@/components/projects/ProjectPreview';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { ScrollGallery } from '@/components/projects/ScrollGallery';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';

// Os projetos sao uma lista de linhas grandes; no desktop a captura segue o cursor (ProjectPreview).
// Depois da lista, as demais telas passam em duas faixas que se movem com a rolagem.
export function Projects() {
  const { projects, projectsContent } = useContent();
  const t = useMotionText();
  const list = useRef<HTMLDivElement>(null);
  const gallery = projects.flatMap((p) => p.shots ?? []);
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading id="projects-title" title={projectsContent.title} description={projectsContent.description} />
      </div>
      <div ref={list} className="project-list border-b border-white/15">
        {projects.map((p, i) => (
          <ProjectStage key={p.id} project={p} index={i} total={projects.length} />
        ))}
        <ProjectPreview scope={list} shots={projects.map((p) => p.shots?.[0])} label={t.view} />
      </div>
      <ScrollGallery shots={gallery} />
      <MoreProjects />
    </section>
  );
}
