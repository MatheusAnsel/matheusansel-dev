import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { navLinks } from '@/Hell';
import { developerInfo } from '@/data/developer';

const repos = [
  { id: 1, name: 'syre', description: 'Sistema financeiro', html_url: 'https://github.com/MatheusAnsel/syre', language: 'TypeScript', stargazers_count: 2, forks_count: 0, pushed_at: '2026-09-19T00:00:00Z', fork: false },
  { id: 2, name: 'um-fork', description: null, html_url: 'https://github.com/MatheusAnsel/um-fork', language: 'Go', stargazers_count: 99, forks_count: 0, pushed_at: '2026-09-18T00:00:00Z', fork: true },
];

function mockGithub(ok: boolean) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      if (!ok) return { ok: false, status: 403, json: async () => ({}) };
      const body = String(url).includes('/repos') ? repos : { public_repos: 2, followers: 1, avatar_url: '', html_url: '' };
      return { ok: true, status: 200, json: async () => body };
    }),
  );
}

const renderHome = () => render(<MemoryRouter><Home /></MemoryRouter>);

describe('Home', () => {
  it('renderiza o nome, o cargo e os CTAs principais', () => {
    mockGithub(true);
    renderHome();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(developerInfo.firstName);
    expect(screen.getAllByText(developerInfo.role).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /GitHub/i }).length).toBeGreaterThan(0);
  });

  it('todo link do menu tem uma secao com o id correspondente', () => {
    mockGithub(true);
    const { container } = renderHome();
    navLinks.forEach(({ href }) => {
      expect(container.querySelector(href), href).not.toBeNull();
    });
  });

  it('lista os repositorios do GitHub e ignora forks', async () => {
    mockGithub(true);
    renderHome();
    expect((await screen.findAllByText('syre')).length).toBeGreaterThan(0);
    expect(screen.queryByText('um-fork')).not.toBeInTheDocument();
  });

  it('nao quebra quando a API do GitHub falha (limite de requisicoes)', async () => {
    mockGithub(false);
    renderHome();
    await waitFor(() => expect(document.querySelectorAll('.animate-pulse').length).toBe(0));
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('o formulario de contato exige nome, e-mail e mensagem', () => {
    mockGithub(true);
    renderHome();
    const form = document.querySelector('form')!;
    const required = form.querySelectorAll('[required]');
    expect(required).toHaveLength(3);
  });
});

describe('NotFound', () => {
  it('renderiza a pagina 404 com link de volta', () => {
    render(<MemoryRouter><NotFound /></MemoryRouter>);
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
  });
});
