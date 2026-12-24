import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { act, render, within } from '@testing-library/react';
import Home from '@/pages/Home';
import ProjectsPage from '@/pages/Projects';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { renderHome } from '@/prerender';
import { contentFor, developerInfo, heroContent, projects } from '@/content';
import { setLang } from '@/lib/lang';

const root = resolve(__dirname, '../..');

vi.stubGlobal(
  'fetch',
  vi.fn(async () => ({ ok: false, status: 403, json: async () => ({}) })),
);

describe('curriculos em ingles', () => {
  it('cada curriculo visivel tem o PDF em ingles em public/, diferente do de portugues', () => {
    const pt = contentFor('pt').cvOptions;
    const en = contentFor('en').cvOptions;
    expect(en.map((c) => c.id)).toEqual(pt.map((c) => c.id));
    en.forEach((c, i) => {
      expect(c.href, c.id).toMatch(/-en\.pdf$/);
      expect(c.href).not.toBe(pt[i].href);
      expect(existsSync(resolve(root, 'public', c.href.replace(/^\//, ''))), c.href).toBe(true);
    });
    // Link antigo do CV em ingles continua abrindo.
    expect(existsSync(resolve(root, 'public', 'cv-matheus-ansel-en.pdf'))).toBe(true);
  });

  it('nao ha mais botao separado de CV em ingles: o botao de idioma troca os curriculos', () => {
    act(() => setLang('pt'));
    const top = render(<Hero />);
    expect(within(top.container).queryByRole('link', { name: /CV em inglês/i })).toBeNull();
    const cv = within(top.container).getAllByRole('link', { name: /Ver currículos/i });
    expect(cv).toHaveLength(1);
    expect(cv[0]).toHaveAttribute('href', '#curriculos');
    top.unmount();

    const pt = render(<Contact />);
    expect(within(pt.container).queryByRole('link', { name: /CV em inglês/i })).toBeNull();
    expect(within(pt.container).getAllByRole('link', { name: /Baixar PDF/ })[0]).toHaveAttribute('href', developerInfo.cvUrl);
    pt.unmount();

    act(() => setLang('en'));
    const en = render(<Contact />);
    const links = within(en.container.querySelector<HTMLElement>('#curriculos')!).getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(contentFor('en').cvOptions.map((c) => c.href));
    expect(within(en.container).getByText('Systems Analyst')).toBeInTheDocument();
    expect(within(en.container).queryByText('Data Analyst')).toBeNull();
    en.unmount();
    act(() => setLang('pt'));
  });
});

describe('topo com a prova na frente', () => {
  it('abre com o projeto em producao e os testes, e os links apontam para secoes que existem', () => {
    expect(heroContent.proof[0].label).toBe('Em produção');
    expect(heroContent.proof.map((x) => x.href)).toContain('#project-oficina');
    const { container } = render(<Home />);
    heroContent.proof.forEach((x) => expect(container.querySelector(x.href), x.href).not.toBeNull());
  });
});

describe('projetos em cartoes compactos', () => {
  const compact = projects;

  it('todos os projetos trazem a arquitetura recolhida, para a pagina ser lida rapido', () => {
    const { container } = render(<ProjectsPage />);
    compact.forEach((p) => {
      expect(container.querySelector(`#project-${p.id} details`), p.id).not.toBeNull();
    });
  });

  it('o conteudo recolhido continua no HTML (pontos, arquitetura e achados)', () => {
    const { container } = render(<ProjectsPage />);
    compact.forEach((p) => {
      const art = container.querySelector<HTMLElement>(`#project-${p.id}`)!;
      expect(art.textContent, p.id).toContain(p.points[0].text);
      expect(art.querySelector('h3')?.textContent).toBe(p.title);
      p.findings?.forEach((f) => expect(art.textContent).toContain(f.after));
    });
  });

  it('o detalhe dos cartoes compactos comeca recolhido', () => {
    const { container } = render(<ProjectsPage />);
    const first = container.querySelector<HTMLDetailsElement>('article[id^="project-"] details')!;
    expect(first.open).toBe(false);
  });

  it('cada cartao compacto tem as acoes principais a vista, fora do bloco recolhido', () => {
    const { container } = render(<ProjectsPage />);
    compact.forEach((p) => {
      const art = container.querySelector<HTMLElement>(`#project-${p.id}`)!;
      const outside = [...art.querySelectorAll('a[href]')].filter((a) => !a.closest('details'));
      if (p.repo) expect(outside.some((a) => a.getAttribute('href') === p.repo), p.id).toBe(true);
      if (p.demo) expect(outside.some((a) => a.getAttribute('href') === p.demo), p.id).toBe(true);
    });
  });
});

describe('pre-render do build', () => {
  const html = renderHome();

  it('traz o conteudo essencial sem depender de JavaScript', () => {
    expect(html).toContain('<h1');
    expect(html).toContain(`href="${developerInfo.cvUrl}"`);
    expect(html).toContain('href="/servicos"');
    ['projects', 'about', 'contact', ...projects.slice(0, 3).map((p) => `project-${p.id}`)].forEach((id) => {
      expect(html, id).toContain(`id="${id}"`);
    });
  });

  it('tem um unico h1 e os links externos mantem rel seguro', () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    const blank = html.match(/<a [^>]*target="_blank"[^>]*>/g) ?? [];
    expect(blank.length).toBeGreaterThan(5);
    blank.forEach((a) => expect(a).toContain('noreferrer'));
  });
});

describe('pre-render da Home em ingles', () => {
  it('renderHomeEn sai em ingles e o idioma volta para portugues depois', async () => {
    const { renderHomeEn } = await import('@/prerender');
    const { currentRenderLang } = await import('@/lib/lang');
    const html = renderHomeEn();
    expect(html).toContain('Systems Analyst and Full Stack Developer');
    expect(html).toContain('id="project-oficina"');
    expect(currentRenderLang()).toBe('pt');
    expect(renderHome()).toContain('Analista de Sistemas');
  });
});

describe('prova de producao da oficina', () => {
  it('o dominio do site do cliente na nota do projeto e um link clicavel, em PT e EN', async () => {
    const oficina = projects.find((p) => p.id === 'oficina');
    expect(oficina?.noteLink?.href).toBe('https://oficinaparada799.com.br');
    for (const lang of ['pt', 'en'] as const) {
      const p = contentFor(lang).projects.find((x) => x.id === 'oficina');
      expect(p?.note, lang).toContain(p?.noteLink?.text);
    }
    act(() => setLang('pt'));
    const { renderProjects } = await import('@/prerender');
    expect(renderProjects()).toMatch(/<a href="https:\/\/oficinaparada799\.com\.br"[^>]*target="_blank"[^>]*rel="noreferrer"/);
  });
});
