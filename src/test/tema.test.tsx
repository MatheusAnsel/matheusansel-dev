import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { currentTheme, setTheme } from '@/lib/theme';
import { act } from 'react';

const button = () => screen.getByRole('button', { name: /tema (claro|escuro)|(light|dark) theme/ });

describe('botao de tema claro/escuro', () => {
  it('comeca no claro, permite trocar de tema e volta para o claro', () => {
    render(<Header />);
    expect(currentTheme()).toBe('light');
    expect(button()).toHaveAccessibleName('Ativar o tema escuro');
    expect(button()).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(button());
    expect(currentTheme()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.documentElement).toHaveClass('dark');
    expect(button()).toHaveAccessibleName('Ativar o tema claro');
    expect(button()).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(button());
    expect(currentTheme()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.documentElement).toHaveClass('light');
  });

  it('atualiza color-scheme e theme-color do navegador', () => {
    document.head.insertAdjacentHTML('beforeend', '<meta name="color-scheme" content="dark"><meta name="theme-color" content="#000000">');
    act(() => setTheme('dark'));
    act(() => setTheme('light'));
    expect(document.querySelector('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute('content', '#ffffff');
    act(() => setTheme('dark'));
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute('content', '#000000');
  });

  it('o tema usa um bootstrap externo permitido pela CSP', () => {
    const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');
    expect(html).toMatch(/<html lang="pt-BR" class="light"/);
    expect(html).toMatch(/<script src="\/theme-bootstrap\.js"><\/script>/);
    const bootstrap = readFileSync(resolve(__dirname, '../../public/theme-bootstrap.js'), 'utf8');
    expect(bootstrap).toMatch(/localStorage\.getItem\('theme'\)/);
  });

  it('os componentes nao usam branco ou preto fixos (exceto o botao do WhatsApp e o veu do menu)', async () => {
    const { globSync } = await import('node:fs');
    const files = globSync('src/{components,pages}/**/*.tsx', { cwd: resolve(__dirname, '../..') });
    const offenders = files.flatMap((f) => {
      const src = readFileSync(resolve(__dirname, '../..', f), 'utf8');
      const hits = src.match(/\b(bg|text|border)-(white|black)\b(?!\/(50|90|40))/g) ?? [];
      return f.endsWith('WhatsappCta.tsx') ? [] : hits.map((h) => `${f}: ${h}`);
    });
    expect(offenders).toEqual([]);
  });
});
