import { SectionHeading } from '@/components/common/SectionHeading';
import { CompactProjects } from '@/components/projects/CompactProjects';
import { MoreProjects } from '@/components/projects/MoreProjects';
import { ProjectStage } from '@/components/projects/ProjectStage';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';
import { EN_PROJECTS_PATH, PROJECTS_PATH } from '@/lib/route';
import { ArrowUpRight } from 'lucide-react';

// Os 3 primeiros (ordem da vitrine do perfil no GitHub: Oficina, Syre e ITSM) sao linhas grandes com
// captura, ficha tecnica e detalhes; os demais viram cartoes compactos, para a pagina nao ficar longa.
const FEATURED = 3;
export function Projects() {
  const { projects, projectsContent } = useContent();
  const lang = useLang();
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start gap-0 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <SectionHeading id="projects-title" title={projectsContent.title} description={projectsContent.description} />
          <a
            href={lang === 'en' ? EN_PROJECTS_PATH : PROJECTS_PATH}
            data-track="projetos_ver_mais"
            className="mb-12 inline-flex items-center gap-3 rounded-full border border-foreground/25 px-5 py-3 font-semibold transition-colors hover:border-signal/70 hover:text-signal sm:mb-16"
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
