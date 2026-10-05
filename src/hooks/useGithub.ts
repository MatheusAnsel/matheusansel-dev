import { useEffect, useState } from 'react';

export interface GhRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface GhUser {
  public_repos: number;
  followers: number;
  avatar_url: string;
  html_url: string;
}

interface CacheEntry {
  t: number;
  u: GhUser;
  r: GhRepo[];
}

const CACHE_TTL = 10 * 60 * 1000;

function readCache(key: string): CacheEntry | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as CacheEntry) : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, value: CacheEntry) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage indisponivel (modo privado, cota cheia): segue sem cache.
  }
}

/**
 * Carrega perfil e repositorios publicos do GitHub. A API anonima limita 60
 * requisicoes/hora por IP, entao a resposta fica 10 min no sessionStorage e o
 * cache vencido serve de reserva quando a API recusa a chamada.
 */
export function useGithub(user: string, enabled = true) {
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [profile, setProfile] = useState<GhUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const key = `gh:${user}`;
    const cached = readCache(key);
    const apply = (u: GhUser, r: GhRepo[]) => {
      if (!active) return;
      setProfile(u);
      setRepos(r.filter((x) => !x.fork));
    };

    if (cached && Date.now() - cached.t < CACHE_TTL) {
      apply(cached.u, cached.r);
      setLoading(false);
      return () => { active = false; };
    }

    Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ])
      .then(([u, r]: [GhUser, GhRepo[]]) => {
        writeCache(key, { t: Date.now(), u, r });
        apply(u, r);
      })
      .catch(() => {
        if (cached) apply(cached.u, cached.r);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [user, enabled]);

  return { repos, profile, loading };
}

export function languageStats(repos: GhRepo[]): [string, number][] {
  const map = new Map<string, number>();
  repos.forEach((r) => {
    if (r.language) map.set(r.language, (map.get(r.language) ?? 0) + 1);
  });
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
}
