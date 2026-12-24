import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { navHrefFor, navLinks, navSectionIds } from '@/content';
import { CountdownHome } from '@/components/sections/CountdownHome';

afterEach(() => {
  localStorage.clear();
});

describe('menu', () => {
  it('tem quatro destinos e Experiencia conta para o item certo', () => {
    expect(navLinks.map((l) => l.name)).toEqual(['Início', 'Mais informações', 'Contato']);
    expect(navHrefFor('experience')).toBe('#more-info');
    expect(navHrefFor('contact')).toBe('#contact');
    expect(navHrefFor('inexistente')).toBeUndefined();
  });

  it('acompanha todas as secoes do menu sem repetir id', () => {
    expect(new Set(navSectionIds).size).toBe(navSectionIds.length);
    expect(navSectionIds).toEqual(['hero', 'more-info', 'projects', 'stack', 'about', 'experience', 'contact']);
  });
});

describe('topo', () => {
  it('mostra a contagem regressiva na pagina inicial', () => {
    render(<CountdownHome />);
    expect(screen.getByRole('heading', { name: 'Contagem regressiva' })).toBeInTheDocument();
    expect(screen.getByText('14 de janeiro de 2027')).toBeInTheDocument();
  });
});

describe('fontes', () => {
  it('nao depende do Google Fonts', () => {
    const html = readFileSync('index.html', 'utf-8');
    expect(html).not.toMatch(/fonts\.googleapis|fonts\.gstatic/);
  });
});
