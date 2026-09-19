import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitFork, Github, Star } from 'lucide-react';
import { developerInfo, githubContent } from '@/content';
import { languageStats, useGithub } from '@/hooks/useGithub';
import { SectionHeading } from '@/components/common/SectionHeading';
import { fade, stagger } from '@/components/common/motion';

const byPushedAt = <T extends { pushed_at: string }>(a: T, b: T) => +new Date(b.pushed_at) - +new Date(a.pushed_at);

export function GithubActivity() {
  const { repos, loading } = useGithub(developerInfo.socials.githubUser);

  const topRepos = useMemo(
    () => [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || byPushedAt(a, b)).slice(0, 6),
    [repos],
  );
  const recentRepos = useMemo(() => [...repos].sort(byPushedAt).slice(0, 3), [repos]);
  const langs = useMemo(() => languageStats(repos), [repos]);

  return (
    <section id="repos" className="relative py-24 md:py-32 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={githubContent.eyebrow} title={githubContent.title} description={githubContent.description} />

        {langs.length > 0 && (
          <motion.div {...fade} className="surface rounded-2xl p-6 card-shadow mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">{githubContent.topLanguagesLabel}</div>
            <div className="flex flex-wrap gap-2">
              {langs.map(([lang, count]) => (
                <span key={lang} className="text-sm px-3 py-1.5 rounded-full bg-secondary border border-border">
                  {lang} <span className="text-muted-foreground">· {count}</span>
                </span>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading && Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="surface rounded-xl p-5 card-shadow animate-pulse h-36" />
          ))}
          {!loading && topRepos.length === 0 && (
            <p className="text-muted-foreground col-span-full">{githubContent.emptyState}</p>
          )}
          {topRepos.map((r, i) => (
            <motion.a
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              {...stagger(i, 0.04)}
              className="group surface rounded-xl p-5 card-shadow hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Github className="size-4" />
                <span className="font-mono font-medium group-hover:underline truncate">{r.name}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 min-h-[2.5rem] line-clamp-2">
                {r.description || githubContent.noDescription}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                {r.language && (
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-foreground" />
                    {r.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><Star className="size-3.5" /> {r.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork className="size-3.5" /> {r.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>

        {recentRepos.length > 0 && (
          <div className="mt-10">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{githubContent.recentLabel}</div>
            <ul className="surface rounded-2xl divide-y divide-border card-shadow">
              {recentRepos.map((r) => (
                <li key={r.id} className="flex items-center justify-between px-5 py-3 text-sm gap-4">
                  <a href={r.html_url} target="_blank" rel="noreferrer" className="font-mono truncate hover:underline">
                    {r.name}
                  </a>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {new Date(r.pushed_at).toLocaleDateString('pt-BR')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 text-center">
          <a
            href={developerInfo.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
          >
            <Github className="size-4" /> {githubContent.profileButton.label}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
