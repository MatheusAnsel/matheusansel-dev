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

  it('conteudo so fica escondido com JavaScript (.js) e a cortina respeita reduzir movimento e modo leve', () => {
    expect(html).toContain("root.classList.add('js')");
    expect(html).toMatch(/prefers-reduced-motion: reduce/);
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

  it('o Sobre traz a foto com texto alternativo e tamanho definido (sem layout shift)', async () => {
    const { renderHome } = await import('@/prerender');
    const html = renderHome();
    expect(html).toMatch(/<img[^>]*src="\/about\/matheus-ansel-1080\.webp"[^>]*>/);
    const img = html.match(/<img[^>]*matheus-ansel-1080\.webp"[^>]*>/)![0];
    expect(img).toContain('alt="Retrato de Matheus Ansel"');
    expect(img).toContain('width="1080"');
    expect(img).toContain('height="1080"');
  });

  it('a vitrine da oficina mostra as capturas do site e a tela da gestao', async () => {
    const { renderHome } = await import('@/prerender');
    const html = renderHome();
    const oficina = html.slice(html.indexOf('id="project-oficina"'));
    expect((oficina.slice(0, oficina.indexOf('</article>')).match(/data-shot="/g) ?? []).length).toBe(3);
    expect(oficina).toContain('/hero/oficina-gestao.png');
  });

  it('o HTML pre-renderizado tem a mesma estrutura do App (com Suspense) para o React hidratar', async () => {
    const { renderHome } = await import('@/prerender');
    expect(renderHome()).toContain('<!--$-->');
  });
});
