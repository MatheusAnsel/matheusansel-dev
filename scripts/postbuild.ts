/**
 * Roda depois do `next build` (output: 'export' em dist/):
 *
 *   next build && tsx scripts/postbuild.ts
 *
 * - Confere que o HTML da Home traz o conteudo essencial sem depender de JavaScript (robos de triagem,
 *   leitores de IA, previas de link). Se faltar algo, o build falha em vez de publicar uma pagina pobre.
 * - Ajusta dist/404.html: sem canonical, com noindex e com <base href="/"> (o menu leva para a Home).
 * - Troca o 'unsafe-inline' do script-src em dist/_headers pelos hashes dos scripts inline gerados.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = (f: string) => readFileSync(`${dist}${f}`, 'utf-8');

for (const f of ['index.html', '404.html', 'me.json', '_headers']) {
  if (!existsSync(`${dist}${f}`)) throw new Error(`dist/${f} nao existe: rode "next build" antes.`);
}

// --- Home -------------------------------------------------------------------------------------
const home = read('index.html');
const required = [
  '<h1',
  'Matheus',
  'id="curriculos"',
  'href="/cv-matheus-ansel-desenvolvedor.pdf"',
  'href="/cv-matheus-ansel-analista-sistemas.pdf"',
  'href="/cv-matheus-ansel-analista-dados.pdf"',
  'href="/cv-matheus-ansel-suporte-ti.pdf"',
  'id="projects"',
  'id="project-oficina"',
  'id="project-itsm"',
  'id="security"',
  'id="quality"',
  'id="about"',
  'id="experience"',
  'id="contact"',
  'Sessão e acesso no ITSM',
  'application/ld+json',
];
const missing = required.filter((s) => !home.includes(s));
if (missing.length) throw new Error(`dist/index.html sem: ${missing.join(', ')}`);
// Na raiz, "https://matheusansel.com" e "https://matheusansel.com/" sao a mesma URL; o Next tira a barra.
if (!/<link rel="canonical" href="https:\/\/matheusansel\.com\/?"/.test(home)) throw new Error('dist/index.html sem canonical.');
if ((home.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error('dist/index.html precisa de exatamente um <h1>.');
console.log(`Home ok: ${(home.length / 1024).toFixed(0)} kB de HTML`);

// --- 404 --------------------------------------------------------------------------------------
let page404 = read('404.html');
if (!page404.includes('404')) throw new Error('dist/404.html sem o "404".');
page404 = page404.replace(/<link rel="canonical"[^>]*>/g, '');
if (!/<meta name="robots" content="noindex/.test(page404)) throw new Error('dist/404.html sem noindex.');
if (!page404.includes('<base href="/"')) page404 = page404.replace('<head>', '<head><base href="/"/>');
writeFileSync(`${dist}404.html`, page404);
console.log('404 ok: noindex, sem canonical, com <base href="/">');

// --- CSP --------------------------------------------------------------------------------------
// Hash de cada <script> inline executavel (JSON-LD nao executa e nao precisa). Assim a CSP nao precisa
// de 'unsafe-inline': um script injetado na pagina por XSS nao roda.
const htmlFiles = readdirSync(dist, { recursive: true, encoding: 'utf-8' }).filter((f) => f.endsWith('.html'));
const hashes = new Set<string>();
for (const file of htmlFiles) {
  for (const m of read(file).matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)) {
    if (m[1]) hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  }
}
if (!hashes.size) throw new Error('Nenhum script inline encontrado: confira o layout antes de mexer na CSP.');
const headers = read('_headers');
const scriptSrc = /(script-src [^;\n]*?)'unsafe-inline'/;
if (!scriptSrc.test(headers)) throw new Error("dist/_headers sem 'unsafe-inline' no script-src para trocar pelos hashes.");
const nextHeaders = headers.replace(scriptSrc, (_m, start: string) => `${start}${[...hashes].join(' ')}`);
const cspLine = nextHeaders.split('\n').find((l) => l.includes('Content-Security-Policy:'))!;
// O Cloudflare Pages aceita linhas de ate 2.000 caracteres no _headers.
if (cspLine.length > 2000) throw new Error(`CSP com ${cspLine.length} caracteres (limite do Cloudflare: 2.000).`);
if (/script-src [^;\n]*'unsafe-inline'/.test(nextHeaders)) throw new Error("Sobrou 'unsafe-inline' no script-src.");
writeFileSync(`${dist}_headers`, nextHeaders);
console.log(`CSP ok: ${hashes.size} hash(es) de script inline, linha com ${cspLine.length} caracteres`);
