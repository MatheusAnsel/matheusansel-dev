import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { navHrefFor, navLinks, navSectionIds } from '@/content';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';

afterEach(() => {
  localStorage.clear();
});

describe('menu', () => {
  it('tem quatro destinos e Seguranca, Testes e Experiencia contam para o item certo', () => {
    expect(navLinks.map((l) => l.name)).toEqual(['Início', 'Projetos', 'Como construo', 'Sobre e trajetória', 'Contato']);
    expect(navHrefFor('security')).toBe('#stack');
    expect(navHrefFor('quality')).toBe('#stack');
    expect(navHrefFor('experience')).toBe('#about');
    expect(navHrefFor('contact')).toBe('#contact');
    expect(navHrefFor('inexistente')).toBeUndefined();
  });

  it('acompanha todas as secoes do menu sem repetir id', () => {
    expect(new Set(navSectionIds).size).toBe(navSectionIds.length);
    expect(navSectionIds).toEqual(expect.arrayContaining(['hero', 'projects', 'stack', 'security', 'quality', 'about', 'experience', 'contact']));
  });
});

describe('topo', () => {
  it('mantem o botao principal e o CV, e GitHub e LinkedIn viram icones com nome acessivel', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /Explorar projetos/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: /Baixar CV/i })).toHaveAttribute('href', '#curriculos');
    const gh = screen.getByRole('link', { name: /Ver GitHub \(abre em nova aba\)/i });
    const li = screen.getByRole('link', { name: /LinkedIn \(abre em nova aba\)/i });
    [gh, li].forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toContain('noreferrer');
    });
  });
});

describe('fontes', () => {
  it('nao depende do Google Fonts', () => {
    const html = readFileSync('index.html', 'utf-8');
    expect(html).not.toMatch(/fonts\.googleapis|fonts\.gstatic/);
  });
});
