// Extracao de dados dos READMEs do GitHub. Funcoes PURAS (sem rede), usadas por
// scripts/sync-projects.ts e cobertas por testes. Regra do projeto: so entra no portfolio o que
// esta escrito no README ou nos metadados do repositorio; tecnologias so se estiverem na lista
// `KNOWN_TECH` (nada de inventar stack a partir de texto solto).

export interface SyncedTests {
  total: number;
  backend: number;
  frontend: number;
}

export interface SyncedFinding {
  before: string;
  after: string;
}

/** Captura de tela baixada do README e guardada em public/synced (ver scripts/sync-projects.ts). */
export interface SyncedShot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SyncedProject {
  pitch?: string;
  shots?: SyncedShot[];
  stack?: string[];
  demo?: string;
  findings?: SyncedFinding[];
  tests?: SyncedTests;
}

export interface ParsedReadme {
  title?: string;
  pitch?: string;
  techText: string;
  findings: SyncedFinding[];
  tests?: SyncedTests;
}

/** Nome canonico (o mesmo exibido nos chips do site) + como reconhece-lo no texto. */
export const KNOWN_TECH: [string, RegExp][] = [
  ['React', /\breact\b/i],
  ['Next.js', /next\.?js/i],
  ['TypeScript', /typescript/i],
  ['Node.js', /node\.?js/i],
  ['Express', /\bexpress\b/i],
  ['NestJS', /nestjs/i],
  ['JavaScript', /javascript/i],
  ['Python', /\bpython\b/i],
  ['Java', /\bjava\b/i],
  ['Zod', /\bzod\b/i],
  ['Swagger/OpenAPI', /swagger|openapi/i],
  ['PostgreSQL', /postgres(ql)?/i],
  ['MySQL', /mysql/i],
  ['PHP', /\bphp\b/i],
  ['Prisma', /prisma/i],
  ['Redis', /redis/i],
  ['Tailwind CSS', /tailwind/i],
  ['Framer Motion', /framer/i],
  ['Vite', /\bvite\b/i],
  ['JWT', /\bjwt\b/i],
  ['bcrypt', /bcrypt/i],
  ['Docker', /docker/i],
  ['GitHub Actions', /github actions|workflows\/ci\.yml/i],
  ['Vercel', /vercel/i],
  ['Render', /\brender\b/i],
  ['Supabase', /supabase/i],
  ['GraphQL', /graphql/i],
  ['Shopify Storefront API', /shopify[ _-]*storefront|storefront api/i],
  ['WhatsApp Cloud API', /whatsapp[ _-]*cloud/i],
];

const EMOJI = /\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|\u{20E3}/gu;

/** Remove emojis (o portfolio e material de carreira: sem emojis) e espacos em excesso. */
export function stripEmoji(s: string): string {
  return s.replace(EMOJI, '').replace(/[ \t]{2,}/g, ' ').trim();
}

/** Markdown/HTML -> texto puro de uma linha. Links viram so o texto; nada de HTML passa. */
export function cleanText(md: string): string {
  return stripEmoji(
    md
      .replace(/!\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)/g, '')
      .replace(/\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/`+([^`]*)`+/g, '$1')
      .replace(/(\*\*|__)(.*?)\1/g, '$2')
      .replace(/(^|[\s(])[*_]([^*_\n]+)[*_](?=[\s).,;:]|$)/g, '$1$2')
      .replace(/\s+/g, ' '),
  );
}

/** Corta em fim de frase (ou palavra) sem passar de `max` caracteres. */
export function capText(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (sentence > max * 0.5) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '') + '…';
}

/** Homepage do repo -> URL https valida, ou undefined. Aceita "dominio.app" sem esquema. */
export function normalizeDemo(homepage: string | null | undefined): string | undefined {
  if (!homepage) return undefined;
  const raw = homepage.trim();
  if (!raw) return undefined;
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== 'https:' || !u.hostname.includes('.')) return undefined;
    return u.toString();
  } catch {
    return undefined;
  }
}

function section(md: string, heading: RegExp): string {
  const lines = md.split('\n');
  const start = lines.findIndex((l) => /^#{2,3}\s/.test(l) && heading.test(l));
  if (start < 0) return '';
  const out: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (/^#{1,2}\s/.test(lines[i])) break;
    out.push(lines[i]);
  }
  return out.join('\n');
}

/** Texto onde procurar tecnologias: badges (shields.io), secao Stack/Tecnologias e topicos. */
function techSource(md: string, topics: string[]): string {
  const badges = [...md.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)]
    .map(([, alt, url]) => {
      const m = url.match(/img\.shields\.io\/badge\/([^?)]*)/);
      return `${alt} ${m ? decodeURIComponent(m[1]).replace(/[_-]/g, ' ') : ''}`;
    })
    .join(' \n');
  const stack = section(md, /^#{2,3}\s*(stack|tecnologias)/i);
  return [badges, stack, topics.join(' ')].join('\n');
}

export function extractStack(text: string): string[] {
  return KNOWN_TECH.map(([name, re]) => ({ name, at: text.search(re) }))
    .filter((t) => t.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((t) => t.name);
}

function firstParagraph(md: string): string | undefined {
  const lines = md.split('\n');
  const t = lines.findIndex((l) => /^#\s+\S/.test(l));
  const body = lines.slice(t + 1).join('\n');
  for (const block of body.split(/\n\s*\n/)) {
    const b = block.trim();
    if (!b) continue;
    if (/^(\[?!\[|<|#|\||>|-{3,}|```|[-*]\s)/.test(b)) continue; // badge, html, titulo, tabela, citacao, lista
    const text = cleanText(b.replace(/\n/g, ' '));
    if (text.length >= 40) return text;
  }
  return undefined;
}

function tableFindings(md: string): SyncedFinding[] {
  const lines = md.split('\n');
  for (let i = 0; i < lines.length - 2; i++) {
    const head = lines[i];
    if (!/^\|/.test(head) || !/^\|[\s:|-]+\|?\s*$/.test(lines[i + 1] ?? '')) continue;
    const cols = head.split('|').map((c) => c.trim()).filter(Boolean);
    if (cols.length !== 2 || !/vulnerab|encontrad/i.test(cols[0]) || !/corre|aplicad/i.test(cols[1])) continue;
    const rows: SyncedFinding[] = [];
    for (let j = i + 2; j < lines.length && /^\|/.test(lines[j]); j++) {
      const c = lines[j].split('|').map((x) => x.trim()).filter((x, k, a) => !(x === '' && (k === 0 || k === a.length - 1)));
      if (c.length >= 2) rows.push({ before: capText(cleanText(c[0]), 160), after: capText(cleanText(c[1]), 200) });
    }
    return rows.filter((r) => r.before && r.after);
  }
  return [];
}

export function parseTests(md: string): SyncedTests | undefined {
  const total = md.match(/(\d+)\s+testes\s+no\s+total/i);
  // "Os 259 do backend" ou "Os 259 testes do backend".
  const be = md.match(/Os\s+(\d+)\s+(?:testes\s+)?do\s+(?:backend|back-end)/i);
  const fe = md.match(/Os\s+(\d+)\s+(?:testes\s+)?do\s+(?:frontend|front-end)/i);
  if (!total || !be || !fe) return undefined;
  const t = { total: +total[1], backend: +be[1], frontend: +fe[1] };
  // Coerencia: se a soma nao bate, o README esta ambiguo e nao publicamos o numero.
  return t.backend + t.frontend === t.total ? t : undefined;
}

export function parseReadme(md: string, topics: string[] = []): ParsedReadme {
  const text = md.replace(/\r\n?/g, '\n');
  const title = text.match(/^#\s+(.+)$/m)?.[1];
  return {
    title: title ? cleanText(title) : undefined,
    pitch: firstParagraph(text),
    techText: techSource(text, topics),
    findings: tableFindings(text),
    tests: parseTests(text),
  };
}

/** Valida o que veio do README; campos invalidos sao descartados (e o site usa o valor anterior). */
export function buildEntry(
  parsed: ParsedReadme,
  opts: { homepage?: string | null; demo: 'homepage' | 'none'; findings?: boolean; tests?: boolean },
): SyncedProject {
  const entry: SyncedProject = {};
  if (parsed.pitch && parsed.pitch.length >= 40) entry.pitch = capText(parsed.pitch, 420);
  const stack = extractStack(parsed.techText);
  if (stack.length) entry.stack = stack.slice(0, 12);
  if (opts.demo === 'homepage') {
    const d = normalizeDemo(opts.homepage);
    if (d) entry.demo = d;
  }
  if (opts.findings && parsed.findings.length) entry.findings = parsed.findings;
  if (opts.tests && parsed.tests) entry.tests = parsed.tests;
  return entry;
}

// ---------------------------------------------------------------------------
// Capturas de tela do README
// ---------------------------------------------------------------------------

/** Quantas capturas guardamos por projeto e o tamanho maximo de cada arquivo. */
export const MAX_SHOTS = 2;
export const MAX_IMAGE_BYTES = 1_500_000;

export interface ReadmeImage {
  /** caminho dentro do repositorio, sem "./" nem "/" inicial */
  path: string;
  alt: string;
}

const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;

/** Caminho relativo seguro dentro do repo, ou undefined (URL externa, "..", extensao nao aceita). */
export function repoImagePath(raw: string): string | undefined {
  let p = raw.trim().replace(/^<|>$/g, '').split(/[?#]/)[0];
  if (!p || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(p)) return undefined; // http(s):, data:, //host
  p = p.replace(/^\.?\//, '').replace(/^\/+/, '');
  if (p.split('/').some((seg) => seg === '..' || seg === '')) return undefined;
  return IMAGE_EXT.test(p) ? p : undefined;
}

/** Texto alternativo da captura: o do README se for descritivo; senao, junta o nome do projeto. */
export function shotAlt(alt: string, title?: string): string {
  const base = title ? `Captura de tela de ${title}` : 'Captura de tela do projeto';
  if (alt.length >= 20) return capText(alt, 140);
  return capText(alt ? `${base}: ${alt}` : base, 140);
}

/**
 * Imagens do proprio repositorio citadas no README (Markdown e <img>), na ordem em que aparecem.
 * Badges e imagens de outros sites sao ignorados: so entra arquivo versionado no repositorio.
 */
export function parseReadmeImages(md: string, title?: string): ReadmeImage[] {
  const text = md.replace(/\r\n?/g, '\n');
  const found: { at: number; path: string; alt: string }[] = [];
  for (const m of text.matchAll(/!\[([^\]]*)\]\(\s*(<[^>]+>|[^)\s]+)[^)]*\)/g)) {
    found.push({ at: m.index ?? 0, path: m[2], alt: m[1] });
  }
  for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!src) continue;
    found.push({ at: m.index ?? 0, path: src, alt: tag.match(/\balt\s*=\s*["']([^"']*)["']/i)?.[1] ?? '' });
  }
  const seen = new Set<string>();
  const out: ReadmeImage[] = [];
  for (const f of found.sort((a, b) => a.at - b.at)) {
    const path = repoImagePath(f.path);
    if (!path || seen.has(path)) continue;
    seen.add(path);
    out.push({ path, alt: shotAlt(cleanText(f.alt), title) });
  }
  return out;
}

export interface ImageInfo {
  ext: 'png' | 'jpg' | 'webp';
  width: number;
  height: number;
}

const be16 = (b: Uint8Array, i: number) => (b[i] << 8) | b[i + 1];
const be32 = (b: Uint8Array, i: number) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
const le16 = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8);
const tag = (b: Uint8Array, i: number) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);

/**
 * Tipo e dimensoes reais de PNG, JPEG e WebP, lidos do proprio arquivo (nao da extensao).
 * Devolve undefined se o conteudo nao for uma dessas imagens ou tiver dimensoes absurdas.
 */
export function imageInfo(b: Uint8Array): ImageInfo | undefined {
  let info: ImageInfo | undefined;
  if (b.length > 24 && b[0] === 0x89 && tag(b, 1) === 'PNG\r') {
    info = { ext: 'png', width: be32(b, 16), height: be32(b, 20) };
  } else if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) break;
      const marker = b[i + 1];
      if (marker === 0xff) { i++; continue; }
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        info = { ext: 'jpg', height: be16(b, i + 5), width: be16(b, i + 7) };
        break;
      }
      i += 2 + be16(b, i + 2);
    }
  } else if (b.length > 30 && tag(b, 0) === 'RIFF' && tag(b, 8) === 'WEBP') {
    const kind = tag(b, 12);
    if (kind === 'VP8 ') info = { ext: 'webp', width: le16(b, 26) & 0x3fff, height: le16(b, 28) & 0x3fff };
    else if (kind === 'VP8L') {
      info = {
        ext: 'webp',
        width: 1 + (((b[22] & 0x3f) << 8) | b[21]),
        height: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)),
      };
    } else if (kind === 'VP8X') {
      info = {
        ext: 'webp',
        width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)),
        height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)),
      };
    }
  }
  if (!info || info.width < 1 || info.height < 1 || info.width > 8000 || info.height > 8000) return undefined;
  return info;
}

// ---------------------------------------------------------------------------
// Descoberta automatica de repositorios publicos novos
// ---------------------------------------------------------------------------

export interface RepoInfo {
  name: string;
  full_name: string;
  private: boolean;
  fork: boolean;
  archived: boolean;
  language: string | null;
  homepage: string | null;
  topics?: string[];
  created_at: string;
}

export interface DiscoveryRules {
  /** repositorios que nunca entram (nome ou dono/nome) */
  ignore: string[];
  /** topico do GitHub que esconde um repositorio do portfolio */
  optOutTopic: string;
  /** limite de repositorios descobertos exibidos */
  max: number;
  /** nome do repositorio de perfil (README do perfil), que nao e projeto */
  profileRepo: string;
}

export interface DiscoveredProject {
  id: string;
  repo: string;
  title: string;
  pitch: string;
  status: string;
  stack: string[];
  demo?: string;
  shots?: SyncedShot[];
  language?: string;
  createdAt: string;
  readme?: string;
}

/** Entra na descoberta: publico, proprio, nao e fork/arquivado/perfil/ignorado/ja curado/opt-out. */
export function isDiscoverable(repo: RepoInfo, rules: DiscoveryRules, curatedRepos: string[]): boolean {
  if (repo.private || repo.fork || repo.archived) return false;
  const name = repo.name.toLowerCase();
  const full = repo.full_name.toLowerCase();
  if (name === rules.profileRepo.toLowerCase()) return false;
  if (rules.ignore.some((i) => [name, full].includes(i.toLowerCase()))) return false;
  if (curatedRepos.some((c) => c.toLowerCase() === full)) return false;
  if ((repo.topics ?? []).includes(rules.optOutTopic)) return false;
  return true;
}

export function slugify(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** "> **Status: Fase 1 em andamento.**" no README vira o status exibido; senao, neutro. */
export function parseStatus(md: string): string | undefined {
  const m = md.match(/^>\s*\*\*\s*Status\s*:\s*(.+?)\.?\s*\*\*/im);
  if (!m) return undefined;
  const t = cleanText(m[1]);
  return t ? capText(t, 48) : undefined;
}

export const DEFAULT_STATUS = 'Repositório público';

/** Monta o projeto descoberto; sem descricao suficiente no README, nao aparece (devolve undefined). */
export function buildDiscovered(repo: RepoInfo, md: string): DiscoveredProject | undefined {
  const parsed = parseReadme(md, repo.topics ?? []);
  if (!parsed.pitch || parsed.pitch.length < 40) return undefined;
  const fallback = repo.name.replace(/[-_]+/g, ' ');
  const title = capText(parsed.title || fallback, 70);
  const stack = extractStack(parsed.techText).slice(0, 12);
  return {
    id: slugify(repo.name) || 'projeto',
    repo: repo.full_name,
    title,
    pitch: capText(parsed.pitch, 420),
    status: parseStatus(md) ?? DEFAULT_STATUS,
    stack,
    demo: normalizeDemo(repo.homepage),
    language: repo.language ?? undefined,
    createdAt: repo.created_at,
  };
}

// ---------------------------------------------------------------------------
// README do perfil (MatheusAnsel/MatheusAnsel): vitrine "Projetos em destaque"
// ---------------------------------------------------------------------------

/** Um cartao da tabela "Projetos em destaque" do README do perfil. */
export interface ProfileFeatured {
  /** dono/repositorio do link "Codigo" */
  repo: string;
  title: string;
  pitch: string;
  /** tecnologias da linha <sub>, normalizadas para os nomes do site */
  stack: string[];
  demo?: string;
  /** imagem de capa do cartao, caminho dentro do repositorio do perfil */
  cover?: ReadmeImage;
}

/** "https://github.com/dono/nome" -> "dono/nome"; qualquer outro link -> undefined. */
function githubRepo(href: string): string | undefined {
  const m = href.match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)\/?$/i);
  return m ? `${m[1]}/${m[2]}` : undefined;
}

/**
 * Le a tabela HTML da secao "Projetos em destaque" do README do perfil, na ordem em que aparece.
 * Cada celula precisa de titulo (<h3>), descricao e link do codigo no GitHub; senao e descartada.
 */
export function parseProfileFeatured(md: string): ProfileFeatured[] {
  const body = section(md.replace(/\r\n?/g, '\n'), /projetos em destaque/i);
  const out: ProfileFeatured[] = [];
  for (const [, cell] of body.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)) {
    const title = cleanText(cell.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i)?.[1] ?? '');
    const anchors = [...cell.matchAll(/<a\s[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
      href: m[1],
      alt: m[2].match(/\balt\s*=\s*["']([^"']*)["']/i)?.[1] ?? '',
    }));
    const repo = anchors.map((a) => githubRepo(a.href)).find(Boolean);
    const afterTitle = cell.split(/<\/h3>/i)[1] ?? '';
    const pitch = capText(cleanText(afterTitle.split(/<br\s*\/?>/i)[0] ?? ''), 420);
    if (!title || !repo || pitch.length < 30) continue;
    const sub = cleanText(cell.match(/<sub>([\s\S]*?)<\/sub>/i)?.[1] ?? '');
    const demoHref = (anchors.find((a) => /^demo$/i.test(a.alt.trim())) ?? anchors.find((a) => !githubRepo(a.href)))?.href;
    const img = parseReadmeImages(cell, title)[0];
    out.push({
      repo,
      title: capText(title, 70),
      pitch,
      stack: extractStack(sub),
      ...(normalizeDemo(demoHref) ? { demo: normalizeDemo(demoHref) } : {}),
      ...(img ? { cover: img } : {}),
    });
  }
  return out;
}
