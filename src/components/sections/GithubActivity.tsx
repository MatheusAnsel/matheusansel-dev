import { useMemo } from 'react';
import { ArrowUpRight, GitFork, Github, Star } from 'lucide-react';
import { developerInfo, githubContent } from '@/content';
import { languageStats, useGithub } from '@/hooks/useGithub';
import { Reveal } from '@/components/common/Reveal';
import { useInView } from '@/hooks/useInView';

const byPushedAt = <T extends { pushed_at: string }>(a: T, b: T) => +new Date(b.pushed_at) - +new Date(a.pushed_at);

export function GithubActivity() {
  const { ref, inView } = useInView<HTMLDivElement>('400px 0px');
  const { repos, loading } = useGithub(developerInfo.socials.githubUser, inView);

  const topRepos = useMemo(
    () => [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || byPushedAt(a, b)).slice(0, 6),
    [repos],
  );
  const recentRepos = useMemo(() => [...repos].sort(byPushedAt).slice(0, 3), [repos]);
  const langs = useMemo(() => languageStats(repos), [repos]);

  return (
    <div id="repos" ref={ref} className="mt-24 md:mt-32 border-t border-border pt-16">
      <div>
        <Reveal className="max-w-2xl mb-10">
          <p className="eyebrow mb-4">{githubContent.eyebrow}</p>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{githubContent.title}</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">{githubContent.description}</p>
        </Reveal>

        {langs.length > 0 && (
          <Reveal className="surface rounded-2xl p-6 card-shadow mb-10">
            <div className="eyebrow mb-4">{githubContent.topLanguagesLabel}</div>
            <div className="flex flex-wrap gap-2">
              {langs.map(([lang, count]) => (
                <span key={lang} className="text-sm px-3 py-1.5 rounded-full bg-secondary border border-border">
                  {lang} <span className="text-muted-foreground">· {count}</span>
                </span>
              ))}
            </div>
          </Reveal>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading && Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="surface rounded-xl p-5 card-shadow animate-pulse h-36" />
          ))}
          {!loading && topRepos.length === 0 && (
            <p className="text-muted-foreground col-span-full">{githubContent.emptyState}</p>
          )}
          {topRepos.map((r, i) => (
            <Reveal
              as="a"
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              delay={i * 40}
              className="group surface rounded-xl p-5 card-shadow hover:bg-secondary/50 hover:border-signal/40 transition-colors"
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
            </Reveal>
          ))}
        </div>

        {recentRepos.length > 0 && (
          <div className="mt-10">
            <div className="eyebrow mb-3">{githubContent.recentLabel}</div>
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
            data-track="github_perfil_completo"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
          >
            <Github className="size-4" /> {githubContent.profileButton.label}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
