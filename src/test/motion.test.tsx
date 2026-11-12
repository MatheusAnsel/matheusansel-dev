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
