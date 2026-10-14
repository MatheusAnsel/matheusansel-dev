import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { navHrefFor, navLinks, navSectionIds } from '@/content';
import { isBackdropPaused, setBackdropPaused, subscribeBackdrop } from '@/lib/backdrop';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';

afterEach(() => {
  setBackdropPaused(false);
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
    expect(screen.getByRole('link', { name: /Baixar CV/i })).toHaveAttribute('download');
    const gh = screen.getByRole('link', { name: /Ver GitHub \(abre em nova aba\)/i });
    const li = screen.getByRole('link', { name: /LinkedIn \(abre em nova aba\)/i });
    [gh, li].forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toContain('noreferrer');
    });
  });
});

describe('pausar o fundo animado', () => {
  it('guarda a escolha, avisa quem ouve e persiste no navegador', () => {
    const listener = vi.fn();
    const off = subscribeBackdrop(listener);
    expect(isBackdropPaused()).toBe(false);
    setBackdropPaused(true);
    setBackdropPaused(true);
    expect(isBackdropPaused()).toBe(true);
    expect(localStorage.getItem('backdrop:paused')).toBe('1');
    expect(listener).toHaveBeenCalledTimes(1);
    off();
  });

  it('o botao do rodape alterna o estado e usa aria-pressed', () => {
    render(<Footer />);
    const button = screen.getByRole('button', { name: /Pausar animação do fundo/i });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(button);
    expect(isBackdropPaused()).toBe(true);
    const resume = screen.getByRole('button', { name: /Retomar animação do fundo/i });
    expect(resume).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(resume);
    expect(isBackdropPaused()).toBe(false);
  });
});

describe('fontes', () => {
  it('nao depende do Google Fonts', () => {
    const html = readFileSync('index.html', 'utf-8');
    expect(html).not.toMatch(/fonts\.googleapis|fonts\.gstatic/);
  });
});
