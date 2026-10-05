/**
 * Sincroniza src/content/projects.synced.json com o README e os metadados de cada repositorio
 * listado em src/content/sync.ts. Roda na GitHub Action (.github/workflows/sync-projects.yml) ou
 * na mao:  GITHUB_TOKEN=... npx vite-node scripts/sync-projects.ts
 *
 * - Falhou ao ler um projeto? Mantem o que ja estava no arquivo e avisa.
 * - Campo invalido/vazio no README? Descartado; o site usa o valor anterior.
 * - So reescreve o arquivo se algum dado extraido mudou (sem commits vazios).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import {
  buildDiscovered, buildEntry, isDiscoverable, parseReadme,
  type DiscoveredProject, type RepoInfo, type SyncedProject,
} from '../src/lib/readmeSync';
import { discovery, syncSources } from '../src/content/sync';

const OUT = new URL('../src/content/projects.synced.json', import.meta.url);
const API = 'https://api.github.com';

interface SyncFile {
  generatedAt: string;
  projects: Record<string, SyncedProject & { readme?: string }>;
  discovered?: DiscoveredProject[];
}

const headers: Record<string, string> = {
  'User-Agent': 'portfolio-sync',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function gh<T>(path: string, accept = 'application/vnd.github+json'): Promise<T> {
  const res = await fetch(`${API}${path}`, { headers: { ...headers, Accept: accept } });
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
  return (accept.includes('raw') ? await res.text() : await res.json()) as T;
}

const previous: SyncFile = existsSync(OUT)
  ? JSON.parse(readFileSync(OUT, 'utf8'))
  : { generatedAt: '', projects: {} };

const strip = (p: SyncedProject & { readme?: string }) => {
  const { readme: _r, ...rest } = p;
  return JSON.stringify(rest);
};

const next: SyncFile['projects'] = {};
let failures = 0;

for (const src of syncSources) {
  try {
    const repo = await gh<{ homepage: string | null; topics?: string[]; private: boolean }>(`/repos/${src.repo}`);
    if (repo.private) throw new Error('repositorio privado: nao sincronizado');
    const [md, meta] = await Promise.all([
      gh<string>(`/repos/${src.repo}/readme`, 'application/vnd.github.raw+json'),
      gh<{ sha: string }>(`/repos/${src.repo}/readme`),
    ]);
    const parsed = parseReadme(md, repo.topics ?? []);
    const fresh = buildEntry(parsed, { homepage: repo.homepage, demo: src.demo, findings: src.findings, tests: src.tests });
    // Campos que nao vieram validos mantem o valor anterior.
    const merged = { ...previous.projects[src.id], ...fresh };
    next[src.id] = { ...merged, readme: meta.sha.slice(0, 7) };
    const missing = (['pitch', 'stack'] as const).filter((k) => !fresh[k]);
    console.log(`ok   ${src.id}${missing.length ? `  (aviso: sem ${missing.join(', ')} no README; mantido o anterior)` : ''}`);
  } catch (e) {
    failures++;
    console.warn(`FALHA ${src.id}: ${(e as Error).message} (mantido o anterior)`);
    if (previous.projects[src.id]) next[src.id] = previous.projects[src.id];
  }
}

// --- Descoberta de repositorios publicos novos ---------------------------------------------
let discovered: DiscoveredProject[] = previous.discovered ?? [];
try {
  const all: RepoInfo[] = [];
  for (let page = 1; page <= 3; page++) {
    const batch = await gh<RepoInfo[]>(`/users/${discovery.owner}/repos?type=owner&per_page=100&sort=created&page=${page}`);
    all.push(...batch);
    if (batch.length < 100) break;
  }
  const curated = syncSources.map((s) => s.repo);
  const candidates = all
    .filter((r) => isDiscoverable(r, discovery, curated))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, discovery.max);

  const found: DiscoveredProject[] = [];
  for (const repo of candidates) {
    try {
      const [md, meta] = await Promise.all([
        gh<string>(`/repos/${repo.full_name}/readme`, 'application/vnd.github.raw+json'),
        gh<{ sha: string }>(`/repos/${repo.full_name}/readme`),
      ]);
      const entry = buildDiscovered(repo, md);
      if (entry) {
        found.push({ ...entry, readme: meta.sha.slice(0, 7) });
        console.log(`novo ${repo.name}`);
      } else {
        console.log(`pula ${repo.name}  (README sem descricao suficiente)`);
      }
    } catch (e) {
      const old = (previous.discovered ?? []).find((d) => d.repo === repo.full_name);
      if (old) found.push(old);
      console.warn(`FALHA descoberta ${repo.name}: ${(e as Error).message}${old ? ' (mantido o anterior)' : ''}`);
    }
  }
  discovered = found;
} catch (e) {
  console.warn(`FALHA ao listar repositorios: ${(e as Error).message} (mantida a lista anterior)`);
}

if (failures === syncSources.length) {
  console.error('Nenhum projeto pode ser sincronizado.');
  process.exit(1);
}

const stripDiscovered = (d: DiscoveredProject[] = []) => JSON.stringify(d.map(({ readme: _r, ...rest }) => rest));
const changed =
  syncSources.some((s) => strip(next[s.id] ?? {}) !== strip(previous.projects[s.id] ?? {})) ||
  stripDiscovered(discovered) !== stripDiscovered(previous.discovered);
if (!changed) {
  console.log('Nada mudou nos READMEs: arquivo mantido.');
} else {
  const out: SyncFile = { generatedAt: new Date().toISOString(), projects: next, discovered };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log('projects.synced.json atualizado.');
}
