/**
 * Pre-renderiza a Home no HTML do build. Roda depois do `vite build`:
 *
 *   vite build && vite-node scripts/prerender.ts
 *
 * Le dist/index.html, gera o HTML da Home com os mesmos componentes do site (src/prerender.tsx),
 * troca o caminho das imagens pelo arquivo com hash que o build gerou e grava tudo dentro de
 * <div id="root">. Tambem gera:
 * - dist/servicos.html: a pagina /servicos (o Cloudflare Pages serve servicos.html em /servicos), com
 *   titulo, descricao, canonical e Open Graph proprios;
 * - dist/en.html: a Home em ingles, servida em /en, com lang, titulo, descricao, canonical e hreflang;
 * - dist/404.html: pagina 404 de verdade (o Cloudflare Pages a entrega com status 404);
 * - o hash do script inline na CSP de dist/_headers, no lugar de 'unsafe-inline'.
 * Se faltar algo essencial no resultado, o build falha em vez de publicar uma pagina pobre.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const indexPath = `${dist}index.html`;
const headersPath = `${dist}_headers`;
const entry = fileURLToPath(new URL('../src/prerender.tsx', import.meta.url));

if (!existsSync(indexPath)) {
  throw new Error('dist/index.html nao existe: rode "vite build" antes do pre-render.');
}

// Import dinamico por caminho montado em tempo de execucao: o tsconfig dos scripts nao precisa
// conhecer JSX nem o alias "@/", que so o Vite resolve.
const { renderHome, renderHomeEn, renderProjects, renderProjectsEn, renderServices, renderNotFound } = (await import(/* @vite-ignore */ entry)) as {
  renderHome: () => string;
  renderHomeEn: () => string;
  renderProjects: () => string;
  renderProjectsEn: () => string;
  renderServices: () => string;
  renderNotFound: () => string;
};

// /me.json: resumo do portfolio que o README do perfil no GitHub le todo dia.
const meEntry = fileURLToPath(new URL('../src/content/me.ts', import.meta.url));
const { buildMe } = (await import(/* @vite-ignore */ meEntry)) as { buildMe: () => unknown };
writeFileSync(`${dist}me.json`, `${JSON.stringify({ ...(buildMe() as object), geradoEm: new Date().toISOString() }, null, 2)}\n`);

// As imagens dos projetos chegam como "/src/assets/projects/nome.webp"; no build elas viram
// "/assets/nome-<hash>.webp". Procura o arquivo gerado pelo nome e troca o caminho.
const built = readdirSync(`${dist}assets`);
function fixAssets(html: string): string {
  const out = html.replace(/\/src\/assets\/projects\/([\w-]+)\.webp/g, (_match, name: string) => {
    const file = built.find((f) => f.startsWith(`${name}-`) && f.endsWith('.webp'));
    if (!file) throw new Error(`Imagem ${name}.webp nao encontrada em dist/assets.`);
    return `/assets/${file}`;
  });
  if (/\/src\//.test(out)) throw new Error('Sobrou caminho de /src/ no HTML pre-renderizado.');
  return out;
}

const html = fixAssets(renderHome());

// O conteudo essencial precisa estar no HTML, sem depender de JavaScript.
const required = [
  '<h1',
  'Matheus',
  'id="curriculos"',
  'href="/cv-matheus-ansel-desenvolvedor.pdf"',
  'href="/cv-matheus-ansel-analista-sistemas.pdf"',
  'id="projects"',
  'id="project-oficina"',
  'id="project-itsm"',
  'id="contact"',
  'href="/servicos"',
];
const missing = required.filter((s) => !html.includes(s));
if (missing.length) {
  throw new Error(`HTML pre-renderizado sem: ${missing.join(', ')}`);
}

const source = readFileSync(indexPath, 'utf-8');
const marker = '<div id="root"></div>';
if (!source.includes(marker)) {
  throw new Error('dist/index.html nao tem o <div id="root"></div> esperado (ja foi pre-renderizado?).');
}

writeFileSync(indexPath, source.replace(marker, () => `<div id="root">${html}</div>`));
console.log(`Pre-render ok: ${(html.length / 1024).toFixed(0)} kB de HTML em dist/index.html`);

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Paginas que nao sao a Home nao tem versao em outro idioma: tira os hreflang da Home. */
const dropHreflang = (page: string) => page.replace(/\s*<link rel="alternate" hreflang="[^"]*"[^>]*>/g, '');
// --- /projetos -----------------------------------------------------------------------------
const projectsUrl = 'https://matheusansel.com/projetos';
const projectsTitle = 'Projetos | Matheus Ansel';
const projectsDescription =
  'Projetos públicos de Matheus Ansel em desenvolvimento de software, dados, infraestrutura e suporte de TI.';
const projectsHtml = fixAssets(renderProjects());
if (!projectsHtml.includes('id="projects"') || !projectsHtml.includes('id="more-projects-title"')) {
  throw new Error('/projetos pre-renderizado sem a lista de projetos ou outros repositorios.');
}
const projectsPage = dropHreflang(source)
  .replace(/<title>[^<]*<\/title>/, `<title>${attr(projectsTitle)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(projectsDescription)}"`)
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${projectsUrl}"`)
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${projectsUrl}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${attr(projectsTitle)}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(projectsDescription)}"`)
  .replace(marker, () => `<div id="root">${projectsHtml}</div>`);
writeFileSync(`${dist}projetos.html`, projectsPage);
mkdirSync(`${dist}projetos`, { recursive: true });
writeFileSync(`${dist}projetos/index.html`, projectsPage);

mkdirSync(`${dist}en`, { recursive: true });
const projectsEnUrl = 'https://matheusansel.com/en/projetos';
const projectsEnTitle = 'Projects | Matheus Ansel';
const projectsEnDescription =
  'Public software, data, infrastructure and IT support projects by Matheus Ansel.';
const projectsEnHtml = fixAssets(renderProjectsEn());
const projectsEnPage = dropHreflang(source)
  .replace('<html lang="pt-BR"', '<html lang="en"')
  .replace(/<title>[^<]*<\/title>/, `<title>${attr(projectsEnTitle)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(projectsEnDescription)}"`)
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${projectsEnUrl}"`)
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${projectsEnUrl}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${attr(projectsEnTitle)}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(projectsEnDescription)}"`)
  .replace(marker, () => `<div id="root">${projectsEnHtml}</div>`);
writeFileSync(`${dist}en/projetos.html`, projectsEnPage);
mkdirSync(`${dist}en/projetos`, { recursive: true });
writeFileSync(`${dist}en/projetos/index.html`, projectsEnPage);
console.log('Projetos ok: dist/projetos.html e dist/en/projetos.html');

// --- /en -------------------------------------------------------------------------------------
// Mesma Home, pre-renderizada em ingles, com a URL propria no canonical e no Open Graph. O og:title
// continua so o nome (decisao de 18/nov/2026), como na versao em portugues.
const langEntry = fileURLToPath(new URL('../src/lib/lang.ts', import.meta.url));
const { metaFor } = (await import(/* @vite-ignore */ langEntry)) as {
  metaFor: (lang: 'pt' | 'en', page: 'home') => { htmlLang: string; title: string; description: string };
};
const enMeta = metaFor('en', 'home');
const enUrl = 'https://matheusansel.com/en';
const enOgDescription =
  'Node.js, TypeScript, React and PostgreSQL. REST APIs, automated tests and CI/CD. Available for Systems Analyst, Full Stack or Back-end roles.';
const htmlEn = fixAssets(renderHomeEn());
if (!htmlEn.includes('Systems Analyst') || !htmlEn.includes('id="project-oficina"')) {
  throw new Error('Home em ingles pre-renderizada sem o conteudo em ingles.');
}
const enPage = source
  .replace('<html lang="pt-BR"', `<html lang="${enMeta.htmlLang}"`)
  .replace(/<title>[^<]*<\/title>/, `<title>${attr(enMeta.title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(enMeta.description)}"`)
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${enUrl}"`)
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${enUrl}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(enOgDescription)}"`)
  .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${attr(enOgDescription)}"`)
  .replace('<meta property="og:locale" content="pt_BR" />', '<meta property="og:locale" content="en_US" />')
  .replace('<meta property="og:locale:alternate" content="en_US" />', '<meta property="og:locale:alternate" content="pt_BR" />')
  .replace(marker, () => `<div id="root">${htmlEn}</div>`);
if (
  !enPage.includes('<html lang="en"') ||
  !enPage.includes(`<link rel="canonical" href="${enUrl}"`) ||
  !enPage.includes('hreflang="pt-BR"') ||
  !enPage.includes(`<title>${attr(enMeta.title)}</title>`)
) {
  throw new Error('dist/en.html saiu sem lang, canonical, hreflang ou titulo em ingles.');
}
writeFileSync(`${dist}en.html`, enPage);
console.log('Ingles ok: dist/en.html');

// --- /servicos -------------------------------------------------------------------------------
// Mesmo index.html, com titulo, descricao, canonical e Open Graph da pagina de servicos e sem o
// preload da foto do topo (que so existe na Home).
const servicesEntry = fileURLToPath(new URL('../src/content/services.ts', import.meta.url));
const { servicesContent, pendingPrices, ogImage } = (await import(/* @vite-ignore */ servicesEntry)) as {
  servicesContent: { pt: { meta: { title: string; description: string } } };
  pendingPrices: () => string[];
  ogImage: { url: string; alt: string };
};
if (!existsSync(`${dist}${new URL(ogImage.url).pathname.slice(1)}`)) {
  throw new Error(`Imagem de previa de /servicos nao existe em dist: ${ogImage.url}`);
}
const sm = servicesContent.pt.meta;
const servicesUrl = 'https://matheusansel.com/servicos';
const servicesHtml = fixAssets(renderServices());
const servicesRequired = ['<h1', 'id="pacotes"', 'id="casos"', 'id="como-funciona"', 'id="duvidas"', 'id="orcamento"', 'wa.me/'];
const servicesMissing = servicesRequired.filter((s) => !servicesHtml.includes(s));
if (servicesMissing.length) throw new Error(`/servicos pre-renderizado sem: ${servicesMissing.join(', ')}`);
const servicesPage = dropHreflang(source)
  .replace(/<title>[^<]*<\/title>/, `<title>${attr(sm.title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(sm.description)}"`)
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${servicesUrl}"`)
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${servicesUrl}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${attr(sm.title)}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(sm.description)}"`)
  .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${attr(sm.title)}"`)
  .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${attr(sm.description)}"`)
  .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${ogImage.url}"`)
  .replace(/(<meta property="og:image:secure_url" content=")[^"]*"/, `$1${ogImage.url}"`)
  .replace(/(<meta property="og:image:alt" content=")[^"]*"/, `$1${attr(ogImage.alt)}"`)
  .replace(/(<meta name="twitter:image" content=")[^"]*"/, `$1${ogImage.url}"`)
  .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
  .replace(marker, () => `<div id="root">${servicesHtml}</div>`);
if (
  !servicesPage.includes(`href="${servicesUrl}"`) ||
  !servicesPage.includes(`<title>${attr(sm.title)}</title>`) ||
  servicesPage.includes('og-image.png')
) {
  throw new Error('dist/servicos.html saiu sem o canonical, o titulo ou a imagem de previa proprios.');
}
writeFileSync(`${dist}servicos.html`, servicesPage);
console.log('Servicos ok: dist/servicos.html');
const pending = pendingPrices();
if (pending.length) console.warn(`AVISO: pacotes sem preco em src/content/services.ts: ${pending.join(', ')}`);

// --- 404 -------------------------------------------------------------------------------------
// Sem canonical (apontaria para a Home) e sem preload da foto do topo; com noindex e <base>.
const notFoundHtml = fixAssets(renderNotFound());
if (!notFoundHtml.includes('404')) throw new Error('Pagina 404 pre-renderizada sem o "404".');
const page404 = dropHreflang(source)
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
  // <base href="/">: os links do menu ("#projects", "#contact") levam para as secoes da Home.
  .replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <base href="/" />\n    <meta name="viewport"')
  .replace(marker, () => `<div id="root">${notFoundHtml}</div>`);
if (page404.includes('rel="canonical"') || !page404.includes('noindex')) {
  throw new Error('dist/404.html saiu com canonical ou sem noindex.');
}
writeFileSync(`${dist}404.html`, page404);
console.log('404 ok: dist/404.html');

// --- CSP -------------------------------------------------------------------------------------
// Hash de cada <script> inline executavel (JSON-LD nao executa e nao precisa). Assim a CSP nao
// precisa de 'unsafe-inline': um script injetado na pagina por XSS nao roda.
const hashes = new Set<string>();
for (const file of [indexPath, `${dist}en.html`, `${dist}projetos.html`, `${dist}en/projetos.html`, `${dist}servicos.html`, `${dist}404.html`]) {
  const page = readFileSync(file, 'utf-8');
  for (const m of page.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  }
}
if (!hashes.size) throw new Error('Nenhum script inline encontrado: confira o index.html antes de mexer na CSP.');
const headers = readFileSync(headersPath, 'utf-8');
const scriptSrc = /(script-src [^;\n]*?)'unsafe-inline'/;
if (!scriptSrc.test(headers)) throw new Error("dist/_headers sem 'unsafe-inline' no script-src para trocar pelo hash.");
const nextHeaders = headers.replace(scriptSrc, (_m, start: string) => `${start}${[...hashes].join(' ')}`);
if (/script-src [^;\n]*'unsafe-inline'/.test(nextHeaders)) throw new Error("Sobrou 'unsafe-inline' no script-src.");
writeFileSync(headersPath, nextHeaders);
console.log(`CSP ok: ${hashes.size} hash(es) de script inline em dist/_headers`);
