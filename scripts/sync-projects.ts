/**
 * Sincroniza src/content/projects.synced.json com o README e os metadados de cada repositorio
 * listado em src/content/sync.ts. Roda na GitHub Action (.github/workflows/sync-projects.yml) ou
 * na mao:  GITHUB_TOKEN=... npx vite-node scripts/sync-projects.ts
 *
 * - Falhou ao ler um projeto? Mantem o que ja estava no arquivo e avisa.
 * - Campo invalido/vazio no README? Descartado; o site usa o valor anterior.
 * - So reescreve o arquivo se algum dado extraido mudou (sem commits vazios).
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import {
  buildDiscovered, buildEntry, imageInfo, isDiscoverable, MAX_IMAGE_BYTES, MAX_SHOTS, parseProfileFeatured, parseReadme,
  parseReadmeImages, type DiscoveredProject, type ProfileFeatured, type ReadmeImage, type RepoInfo, type SyncedProject,
  type SyncedShot,
} from '../src/lib/readmeSync';
import { discovery, profileSource, syncSources } from '../src/content/sync';

const OUT = new URL('../src/content/projects.synced.json', import.meta.url);
const SHOTS_DIR = new URL('../public/synced/', import.meta.url);
const API = 'https://api.github.com';

type SyncedFeatured = Omit<ProfileFeatured, 'cover'> & { cover?: SyncedShot };

interface SyncFile {
  generatedAt: string;
  projects: Record<string, SyncedProject & { readme?: string }>;
  discovered?: DiscoveredProject[];
  profile?: { featured: SyncedFeatured[]; readme?: string };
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

/**
 * Baixa as primeiras capturas de tela do README para public/synced e devolve o que o site usa.
 * O tipo e as dimensoes vem do conteudo do arquivo (nada de confiar na extensao) e o nome leva um
 * hash do conteudo: imagem trocada no repositorio vira arquivo novo, sem cache velho no navegador.
 * [] = o README nao tem imagens do repositorio; undefined = falhou (mantem as anteriores).
 */
async function fetchShots(id: string, repo: string, md: string, title?: string): Promise<SyncedShot[] | undefined> {
  return downloadImages(id, repo, parseReadmeImages(md, title));
}

async function downloadImages(id: string, repo: string, images: ReadmeImage[], max = MAX_SHOTS): Promise<SyncedShot[] | undefined> {
  const shots: SyncedShot[] = [];
  let failed = 0;
  for (const img of images) {
    if (shots.length >= max) break;
    try {
      const url = `https://raw.githubusercontent.com/${repo}/HEAD/${img.path.split('/').map(encodeURIComponent).join('/')}`;
      const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-sync' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const bytes = new Uint8Array(await res.arrayBuffer());
      if (bytes.length > MAX_IMAGE_BYTES) throw new Error(`${(bytes.length / 1e6).toFixed(1)} MB (maximo ${MAX_IMAGE_BYTES / 1e6} MB)`);
      const info = imageInfo(bytes);
      if (!info) throw new Error('nao e PNG, JPEG nem WebP valido');
      const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 8);
      const name = `${id}-${shots.length + 1}-${hash}.${info.ext}`;
      mkdirSync(SHOTS_DIR, { recursive: true });
      writeFileSync(new URL(name, SHOTS_DIR), bytes);
      shots.push({ src: `/synced/${name}`, alt: img.alt, width: info.width, height: info.height });
    } catch (e) {
      failed++;
      console.warn(`aviso: imagem ${img.path} de ${id}: ${(e as Error).message}`);
    }
  }
  if (images.length && !shots.length && failed) return undefined;
  return shots;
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
    const shots = await fetchShots(src.id, src.repo, md, parsed.title);
    if (shots?.length) fresh.shots = shots;
    // Campos que nao vieram validos mantem o valor anterior.
    const merged = { ...previous.projects[src.id], ...fresh };
    if (shots && !shots.length) delete merged.shots; // README sem imagens: nada a exibir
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
        const old = (previous.discovered ?? []).find((d) => d.repo === repo.full_name);
        const shots = await fetchShots(entry.id, repo.full_name, md, entry.title);
        const kept = shots ?? old?.shots;
        found.push({ ...entry, ...(kept?.length ? { shots: kept } : {}), readme: meta.sha.slice(0, 7) });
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

// --- README do perfil: ordem, titulo, descricao e tecnologias da vitrine ------------------
let profile = previous.profile;
try {
  const md = await gh<string>(`/repos/${profileSource.repo}/readme`, 'application/vnd.github.raw+json');
  const meta = await gh<{ sha: string }>(`/repos/${profileSource.repo}/readme`);
  const parsed = parseProfileFeatured(md);
  if (!parsed.length) throw new Error('tabela "Projetos em destaque" nao encontrada ou vazia');
  const featured: SyncedFeatured[] = [];
  for (const f of parsed) {
    const id = syncSources.find((s) => s.repo.toLowerCase() === f.repo.toLowerCase())?.id ?? f.repo.split('/')[1].toLowerCase();
    const old = previous.profile?.featured.find((o) => o.repo === f.repo)?.cover;
    const cover = f.cover ? (await downloadImages(`perfil-${id}`, profileSource.repo, [f.cover], 1))?.[0] ?? old : undefined;
    const { cover: _c, ...rest } = f;
    featured.push({ ...rest, ...(cover ? { cover } : {}) });
  }
  profile = { featured, readme: meta.sha.slice(0, 7) };
  console.log(`ok   perfil  (${featured.map((f) => f.repo.split('/')[1]).join(', ')})`);
} catch (e) {
  console.warn(`FALHA perfil: ${(e as Error).message} (mantido o anterior)`);
}

if (failures === syncSources.length) {
  console.error('Nenhum projeto pode ser sincronizado.');
  process.exit(1);
}

const stripDiscovered = (d: DiscoveredProject[] = []) => JSON.stringify(d.map(({ readme: _r, ...rest }) => rest));
const changed =
  syncSources.some((s) => strip(next[s.id] ?? {}) !== strip(previous.projects[s.id] ?? {})) ||
  stripDiscovered(discovered) !== stripDiscovered(previous.discovered) ||
  JSON.stringify(profile?.featured ?? []) !== JSON.stringify(previous.profile?.featured ?? []);
// Remove capturas que nenhum projeto usa mais (imagem trocada ou projeto removido).
function pruneShots() {
  if (!existsSync(SHOTS_DIR)) return;
  const used = new Set(
    [
      ...[...Object.values(next), ...discovered].flatMap((p) => p.shots ?? []),
      ...(profile?.featured ?? []).flatMap((f) => (f.cover ? [f.cover] : [])),
    ].map((sh) => sh.src.replace('/synced/', '')),
  );
  for (const f of readdirSync(SHOTS_DIR)) if (!used.has(f)) rmSync(new URL(f, SHOTS_DIR));
}
pruneShots();

if (!changed) {
  console.log('Nada mudou nos READMEs: arquivo mantido.');
} else {
  const out: SyncFile = { generatedAt: new Date().toISOString(), projects: next, discovered, ...(profile ? { profile } : {}) };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log('projects.synced.json atualizado.');
}
