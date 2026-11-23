import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Reveal } from '@/components/common/Reveal';
import { SplitWords } from '@/components/common/SplitWords';

const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');
const css = readFileSync(resolve(__dirname, '../index.css'), 'utf8');

describe('movimento', () => {
  it('SplitWords quebra em palavras sem perder o texto nem o nome acessivel', () => {
    render(<h2><SplitWords text="Matheus  Ansel" /></h2>);
    const h = screen.getByRole('heading', { name: 'Matheus Ansel' });
    expect(h.textContent).toBe('Matheus Ansel');
    expect(h.querySelectorAll('.word-inner')).toHaveLength(2);
  });

  it('Reveal marca a variante no data-reveal (fade fica vazio)', () => {
    render(
      <>
        <Reveal data-testid="fade">a</Reveal>
        <Reveal data-testid="mask" variant="mask">b</Reveal>
        <Reveal data-testid="clip" variant="clip">c</Reveal>
      </>,
    );
    expect(screen.getByTestId('fade').getAttribute('data-reveal')).toBe('');
    expect(screen.getByTestId('mask').getAttribute('data-reveal')).toBe('mask');
    expect(screen.getByTestId('clip').getAttribute('data-reveal')).toBe('clip');
  });

  it('conteudo so fica escondido com JavaScript (.js) e a cortina so some no modo leve', () => {
    expect(html).toContain("root.classList.add('js')");
    expect(html).not.toMatch(/prefers-reduced-motion/);
    expect(css).not.toMatch(/prefers-reduced-motion/);
    expect(html).toMatch(/perf=lite/);
    expect(css).not.toMatch(/^\[data-reveal\]\s*\{/m);
    expect(css).toContain('.js [data-reveal] {');
    expect(css).toMatch(/:root\[data-perf="lite"\] \.intro-curtain \{ display: none !important; \}/);
  });

  it('nao sobra nome de versao antiga no site', () => {
    expect(css).not.toMatch(/\bV3\b/);
    expect(html).not.toMatch(/\bV3\b/);
  });
});

describe('foto, contadores e vitrine', () => {
  it('CountUp mostra o valor final no HTML e preserva o texto', async () => {
    const { CountUp } = await import('@/components/common/CountUp');
    const { renderToString } = await import('react-dom/server');
    const html = renderToString(<CountUp text="280 testes automatizados" />);
    expect(html).toContain('280');
    expect(html.replace(/<[^>]+>/g, '')).toBe('280 testes automatizados');
  });

  it('CountUp nunca troca o texto real por 0: a contagem fica so no ::after', async () => {
    const { CountUp } = await import('@/components/common/CountUp');
    const { container } = render(<CountUp text="mais de 20 veiculos cadastrados" />);
    const num = container.querySelector('.count-up')!;
    // Montado e ja observado: o texto lido por leitor de tela e copia continua o valor final.
    expect(container.textContent).toBe('mais de 20 veiculos cadastrados');
    expect(num.textContent).toBe('20');
    expect(css).toMatch(/\.count-up\.is-counting::after\s*{[^}]*content: attr\(data-count\) \/ ''/);
  });

  it('o topo traz o retrato com texto alternativo e tamanho definido (sem layout shift)', async () => {
    const { renderHome } = await import('@/prerender');
    const html = renderHome();
    const hero = html.slice(html.indexOf('id="hero"'), html.indexOf('id="projects"'));
    const img = hero.match(/<img[^>]*matheus-ansel-1254\.webp"[^>]*>/)![0];
    expect(img).toContain('alt="Retrato de Matheus Ansel"');
    expect(img).toContain('width="1254"');
    expect(img).toContain('height="1254"');
    // Um unico h1; as repeticoes do nome na faixa sao decorativas.
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it('cada projeto mostra a captura a vista (sem depender de hover); os detalhes da oficina trazem a gestao', async () => {
    const { renderHome } = await import('@/prerender');
    const html = renderHome();
    expect(html).not.toContain('data-preview');
    for (const id of ['oficina', 'syre', 'itsm']) {
      const row = html.slice(html.indexOf(`id="project-${id}"`));
      const head = row.slice(0, row.indexOf('<details'));
      expect(head, id).toMatch(/<figure[^>]*tile-media(?![^"]*lg:hidden)[^>]*>\s*<img/);
    }
    // Os demais aparecem em cartoes compactos, tambem com a captura a vista.
    for (const id of ['brasil-econ', 'jotajogadbd', 'silva-pneus', 'ecanbuy', 'barbearia']) {
      const card = html.slice(html.indexOf(`id="project-${id}"`));
      expect(card.slice(0, card.indexOf('<details')), id).toMatch(/<img /);
    }
    const oficina = html.slice(html.indexOf('id="project-oficina"'));
    expect(oficina.slice(0, oficina.indexOf('</article>'))).toContain('/hero/oficina-gestao.webp');
  });

  it('menu lateral fica fora da leitura enquanto fechado', async () => {
    const { renderHome } = await import('@/prerender');
    expect(renderHome()).toMatch(/id="menu-lateral"[^>]*aria-hidden="true"[^>]*inert/);
  });

  it('o HTML pre-renderizado tem a mesma estrutura do App (com Suspense) para o React hidratar', async () => {
    const { renderHome } = await import('@/prerender');
    expect(renderHome()).toContain('<!--$-->');
  });
});
