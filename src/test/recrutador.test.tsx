import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { render, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '@/pages/Home';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { renderHome } from '@/prerender';
import { developerInfo, heroContent, projects } from '@/content';

const root = resolve(__dirname, '../..');

vi.stubGlobal(
  'fetch',
  vi.fn(async () => ({ ok: false, status: 403, json: async () => ({}) })),
);

describe('curriculo em ingles', () => {
  it('o PDF existe em public/ e o caminho e diferente do curriculo em portugues', () => {
    expect(existsSync(resolve(root, 'public', developerInfo.cvEnUrl.replace(/^\//, '')))).toBe(true);
    expect(developerInfo.cvEnUrl).not.toBe(developerInfo.cvUrl);
  });

  it('aparece no topo e no contato, como download', () => {
    const top = render(<Hero />);
    const hero = within(top.container).getByRole('link', { name: heroContent.ctas.cvEn.label });
    expect(hero).toHaveAttribute('href', developerInfo.cvEnUrl);
    expect(hero).toHaveAttribute('download');
    // O botao principal de CV continua sendo o de portugues, e continua unico.
    expect(within(top.container).getAllByRole('link', { name: /Baixar CV/i })).toHaveLength(1);
    top.unmount();

    const bottom = render(<Contact />);
    const contact = within(bottom.container).getByRole('link', { name: /CV em inglês/i });
    expect(contact).toHaveAttribute('href', developerInfo.cvEnUrl);
    expect(contact).toHaveAttribute('download');
  });
});

describe('topo com a prova na frente', () => {
  it('abre com o projeto em producao e os testes, e os links apontam para secoes que existem', () => {
    expect(heroContent.proof[0].label).toBe('Em produção');
    expect(heroContent.proof.map((x) => x.href)).toContain('#project-oficina');
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
    heroContent.proof.forEach((x) => expect(container.querySelector(x.href), x.href).not.toBeNull());
  });
});

describe('projetos em cartoes compactos', () => {
  const featured = projects.slice(0, 2);
  const compact = projects.slice(2);

  it('os dois primeiros ficam abertos e os demais trazem o detalhe recolhido', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
    featured.forEach((p) => {
      expect(container.querySelector(`#project-${p.id} details`), p.id).toBeNull();
    });
    compact.forEach((p) => {
      expect(container.querySelector(`#project-${p.id} details`), p.id).not.toBeNull();
    });
  });

  it('o conteudo recolhido continua no HTML (pontos, arquitetura e achados)', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
    compact.forEach((p) => {
      const art = container.querySelector<HTMLElement>(`#project-${p.id}`)!;
      expect(art.textContent, p.id).toContain(p.points[0].text);
      expect(art.querySelector('h3')?.textContent).toBe(p.title);
      p.findings?.forEach((f) => expect(art.textContent).toContain(f.after));
    });
  });

  it('o Telecall abre com os achados visiveis, porque e o que prova o projeto', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
    const details = container.querySelector<HTMLDetailsElement>('#project-telecall details')!;
    expect(details.open).toBe(true);
    const barbio = container.querySelector<HTMLDetailsElement>('#project-barbearia details')!;
    expect(barbio.open).toBe(false);
  });

  it('cada cartao compacto tem as acoes principais a vista, fora do bloco recolhido', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>);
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
    expect(html).toContain(`href="${developerInfo.cvEnUrl}"`);
    expect(html).toContain('Galactic Problem Solver');
    ['projects', 'security', 'quality', 'about', 'experience', 'contact', ...projects.map((p) => `project-${p.id}`)].forEach((id) => {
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
