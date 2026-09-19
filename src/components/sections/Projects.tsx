import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { featuredProject, projects, projectsContent } from '@/content';
import type { Project } from '@/content';
import { Chip } from '@/components/common/Chip';
import { SectionHeading } from '@/components/common/SectionHeading';
import { fade, stagger } from '@/components/common/motion';

const { labels } = projectsContent;

function Label({ children }: { children: string }) {
  return <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{children}</div>;
}

function ProjectLinks({ project, size = 'lg' }: { project: Project; size?: 'lg' | 'sm' }) {
  if (!project.repo && !project.demo) return null;
  if (size === 'sm') {
    const icon =
      'p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors';
    return (
      <div className="flex items-center gap-1">
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} — código no GitHub`} className={icon}>
            <Github className="size-4" />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} — versão publicada`} className={icon}>
            <ExternalLink className="size-4" />
          </a>
        )}
      </div>
    );
  }
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-glow transition-colors min-h-11"
        >
          <Github className="size-4" /> {labels.repo}
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full surface text-sm font-medium hover:bg-secondary transition-colors min-h-11"
        >
          <ExternalLink className="size-4" /> {labels.demo}
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.article {...fade} className="surface rounded-3xl p-6 md:p-10 elevated-shadow overflow-hidden">
      <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
        <div className="lg:col-span-3 order-2 lg:order-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-xs text-muted-foreground mb-4">
            <Sparkles className="size-3" aria-hidden /> {projectsContent.featuredLabel}
          </div>
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-4 text-muted-foreground leading-relaxed">{project.description}</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            <div>
              <Label>{labels.features}</Label>
              <ul className="space-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-foreground/90">
                    <span className="mt-1.5 size-1.5 rounded-full bg-foreground shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>{labels.stack}</Label>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => <Chip key={t} label={t} />)}
              </div>
            </div>
            {project.architecture && (
              <div className="sm:col-span-2">
                <Label>{labels.architecture}</Label>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.architecture}</p>
              </div>
            )}
            {project.challenges && (
              <div className="sm:col-span-2">
                <Label>{labels.challenges}</Label>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.challenges}</p>
              </div>
            )}
          </div>

          <ProjectLinks project={project} />
        </div>

        <div className="lg:col-span-2 order-1 lg:order-2">
          {project.image ? (
            <div className="aspect-[4/3] w-full rounded-2xl border border-border bg-secondary/50 overflow-hidden">
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
          ) : (
            <dl className="grid grid-cols-2 gap-3">
              {project.highlights?.map((h) => (
                <div key={h.label} className="rounded-2xl border border-border bg-secondary/50 p-5">
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="text-4xl font-semibold tracking-tight">{h.value}</dd>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">{h.label}</p>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article {...stagger(index, 0.06)} className="surface rounded-2xl p-6 card-shadow flex flex-col">
      {project.image && (
        <div className="aspect-video w-full rounded-xl border border-border overflow-hidden mb-5">
          <img src={project.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
        </div>
      )}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <ProjectLinks project={project} size="sm" />
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
      <ul className="space-y-1.5 mb-4">
        {project.features.map((f) => (
          <li key={f} className="flex gap-2 text-xs text-muted-foreground">
            <span className="mt-1.5 size-1 rounded-full bg-muted-foreground shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.stack.map((t) => <Chip key={t} label={t} />)}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 lg:px-8 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={projectsContent.eyebrow} title={projectsContent.title} description={projectsContent.description} />
        <FeaturedProject project={featuredProject} />

        <h3 className="mt-16 mb-6 text-lg font-semibold tracking-tight">{projectsContent.otherTitle}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
