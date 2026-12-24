import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(__dirname, '../..');
const read = (p: string) => readFileSync(resolve(root, p), 'utf-8');
const html = read('index.html');
const attr = (re: RegExp) => html.match(re)?.[1];

describe('metadados do index.html', () => {
  it('canonical e og:url sao URLs absolutas', () => {
    expect(attr(/rel="canonical" href="([^"]*)"/)).toMatch(/^https:\/\//);
    expect(attr(/property="og:url" content="([^"]*)"/)).toMatch(/^https:\/\//);
  });

  it('og:image e twitter:image apontam para um arquivo que existe em public/', () => {
    for (const re of [/property="og:image" content="([^"]*)"/, /name="twitter:image" content="([^"]*)"/]) {
      const url = attr(re);
      expect(url).toMatch(/^https:\/\//);
      const file = new URL(url!).pathname.slice(1);
      expect(existsSync(resolve(root, 'public', file))).toBe(true);
    }
  });

  it('o JSON-LD e valido e nao carrega o prefixo mailto no e-mail', () => {
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    const data = JSON.parse(raw!);
    expect(data['@type']).toBe('Person');
    expect(data.email).not.toMatch(/^mailto:/);
    expect(data.url).toMatch(/^https:\/\//);
  });

  it('nao anuncia tecnologias ou funcoes que o site nao apresenta', () => {
    const lower = html.toLowerCase();
    for (const term of ['spring boot', 'service desk', 'it support']) {
      expect(lower).not.toContain(term);
    }
  });
});

describe('sitemap e robots', () => {
  it('sitemap so tem URLs absolutas', () => {
    const locs = [...read('public/sitemap.xml').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(0);
    locs.forEach((l) => expect(l).toMatch(/^https:\/\//));
  });

  it('robots.txt aponta para o sitemap', () => {
    expect(read('public/robots.txt')).toMatch(/^Sitemap: https:\/\/.+\/sitemap\.xml$/m);
  });
});

describe('higiene do repositorio', () => {
  it('nao versiona codigo de templates pagos nem restos de scaffold', () => {
    for (const p of ['tailwind-plus', 'PLAN.md', 'SPECIFICATION.md', 'bun.lockb']) {
      expect(existsSync(resolve(root, p)), p).toBe(false);
    }
  });
});

describe('uma fonte so para descricao e cargo', () => {
  it('a meta description em portugues do lang.ts e a mesma do index.html', async () => {
    const { applyDocumentLang } = await import('@/lib/lang');
    const meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
    applyDocumentLang('pt');
    expect(meta.content).toBe(attr(/<meta name="description" content="([^"]*)"/));
    meta.remove();
  });

  it('o cargo do JSON-LD e o mesmo do site', async () => {
    const { developerInfo } = await import('@/content');
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(JSON.parse(raw!).jobTitle).toBe(developerInfo.role);
  });
});

describe('cabecalhos de seguranca (public/_headers)', () => {
  const headers = read('public/_headers');
  it('tem HSTS, COOP e CSP sem iframe nem object', () => {
    expect(headers).toMatch(/Strict-Transport-Security: max-age=\d+/);
    expect(headers).toContain('Cross-Origin-Opener-Policy: same-origin');
    expect(headers).toContain("frame-ancestors 'none'");
    expect(headers).toContain("object-src 'none'");
  });
});

describe('versao em ingles indexavel (/en)', () => {
  it('o <title> leva nome e cargo; o og:title continua so o nome', () => {
    expect(attr(/<title>([^<]*)<\/title>/)).toBe('Matheus Ansel | Analista de Sistemas e Desenvolvedor Full Stack');
    expect(attr(/property="og:title" content="([^"]*)"/)).toBe('Matheus Ansel');
  });

  it('a Home declara as duas versoes por hreflang, com x-default em portugues', () => {
    expect(attr(/hreflang="pt-BR" href="([^"]*)"/)).toBe('https://matheusansel.com/');
    expect(attr(/hreflang="en" href="([^"]*)"/)).toBe('https://matheusansel.com/en');
    expect(attr(/hreflang="x-default" href="([^"]*)"/)).toBe('https://matheusansel.com/');
  });

  it('o sitemap lista /en com as alternativas de idioma', () => {
    const sitemap = read('public/sitemap.xml');
    expect(sitemap).toContain('<loc>https://matheusansel.com/en</loc>');
    expect(sitemap.match(/hreflang="en" href="https:\/\/matheusansel\.com\/en"/g)).toHaveLength(2);
  });

  it('curriculos em PDF continuam publicos, mas com noindex', () => {
    const headers = read('public/_headers');
    expect(headers).toMatch(/\/cv-\*\r?\n\s+X-Robots-Tag: noindex/m);
    expect(existsSync(resolve(root, 'public/cv-matheus-ansel.pdf'))).toBe(true);
  });
});
