/**
 * Pre-renderiza a Home no HTML do build. Roda depois do `vite build`:
 *
 *   vite build && vite-node scripts/prerender.ts
 *
 * Le dist/index.html, gera o HTML da Home com os mesmos componentes do site (src/prerender.tsx),
 * troca o caminho das imagens pelo arquivo com hash que o build gerou e grava tudo dentro de
 * <div id="root">. Se faltar algo essencial no resultado, o build falha em vez de publicar uma
 * pagina pobre.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const indexPath = `${dist}index.html`;
const entry = fileURLToPath(new URL('../src/prerender.tsx', import.meta.url));

if (!existsSync(indexPath)) {
  throw new Error('dist/index.html nao existe: rode "vite build" antes do pre-render.');
}

// Import dinamico por caminho montado em tempo de execucao: o tsconfig dos scripts nao precisa
// conhecer JSX nem o alias "@/", que so o Vite resolve.
const { renderHome } = (await import(/* @vite-ignore */ entry)) as { renderHome: () => string };

// /me.json: resumo do portfolio que o README do perfil no GitHub le todo dia.
const meEntry = fileURLToPath(new URL('../src/content/me.ts', import.meta.url));
const { buildMe } = (await import(/* @vite-ignore */ meEntry)) as { buildMe: () => unknown };
writeFileSync(`${dist}me.json`, `${JSON.stringify({ ...(buildMe() as object), geradoEm: new Date().toISOString() }, null, 2)}\n`);

let html = renderHome();

// As imagens dos projetos chegam como "/src/assets/projects/nome.webp"; no build elas viram
// "/assets/nome-<hash>.webp". Procura o arquivo gerado pelo nome e troca o caminho.
const built = readdirSync(`${dist}assets`);
html = html.replace(/\/src\/assets\/projects\/([\w-]+)\.webp/g, (match, name: string) => {
  const file = built.find((f) => f.startsWith(`${name}-`) && f.endsWith('.webp'));
  if (!file) throw new Error(`Imagem ${name}.webp nao encontrada em dist/assets.`);
  return `/assets/${file}`;
});

if (/\/src\//.test(html)) {
  throw new Error('Sobrou caminho de /src/ no HTML pre-renderizado.');
}

// O conteudo essencial precisa estar no HTML, sem depender de JavaScript.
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
