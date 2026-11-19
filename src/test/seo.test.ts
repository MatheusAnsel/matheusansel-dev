import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { metadata } from '@/app/layout';
import { SITE_URL, personJsonLd } from '@/content/site';

const root = resolve(__dirname, '../..');
const read = (p: string) => readFileSync(resolve(root, p), 'utf-8');

const og = metadata.openGraph as { url: string; images: { url: string }[] };
const tw = metadata.twitter as { images: string[] };

describe('metadados do site (src/app/layout.tsx)', () => {
  it('URL base, og:url e imagens sao absolutas', () => {
    expect(String(metadata.metadataBase)).toBe(`${SITE_URL}/`);
    expect(og.url).toMatch(/^https:\/\//);
  });

  it('og:image e twitter:image apontam para um arquivo que existe em public/', () => {
    for (const url of [og.images[0].url, tw.images[0]]) {
      expect(url).toMatch(/^https:\/\//);
      const file = new URL(url).pathname.slice(1);
      expect(existsSync(resolve(root, 'public', file))).toBe(true);
    }
  });

  it('o JSON-LD e valido e nao carrega o prefixo mailto no e-mail', () => {
    const data = JSON.parse(JSON.stringify(personJsonLd));
    expect(data['@type']).toBe('Person');
    expect(data.email).not.toMatch(/^mailto:/);
    expect(data.url).toMatch(/^https:\/\//);
  });

  it('nao anuncia tecnologias ou funcoes que o site nao apresenta', () => {
    const lower = JSON.stringify({ metadata, personJsonLd }).toLowerCase();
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
  it('a meta description do site e a mesma que o lang.ts aplica em portugues', async () => {
    const { applyDocumentLang } = await import('@/lib/lang');
    const meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
    applyDocumentLang('pt');
    expect(meta.content).toBe(metadata.description);
    meta.remove();
  });

  it('o cargo do JSON-LD e o mesmo do site', async () => {
    const { developerInfo } = await import('@/content');
    expect(personJsonLd.jobTitle).toBe(developerInfo.role);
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
