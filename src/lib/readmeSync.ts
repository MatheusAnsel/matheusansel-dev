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

export interface SyncedProject {
  pitch?: string;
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
  const be = md.match(/Os\s+(\d+)\s+do\s+(?:backend|back-end)/i);
  const fe = md.match(/Os\s+(\d+)\s+do\s+(?:frontend|front-end)/i);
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
