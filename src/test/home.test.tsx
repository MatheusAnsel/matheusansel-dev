import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { cvOptions, developerInfo, discovered, navLinks, projects, stackLayers } from '@/content';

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

beforeEach(() => sessionStorage.clear());

const renderHome = () => render(<Home />);

describe('Home', () => {
  it('renderiza o nome, o cargo, a stack e os CTAs principais', () => {
    mockGithub(true);
    renderHome();
    expect(screen.getByRole('heading', { level: 1, name: 'Contagem regressiva' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: developerInfo.name })).toBeInTheDocument();
    expect(screen.getAllByText(developerInfo.role).length).toBeGreaterThan(0);
    expect(screen.getByText(developerInfo.stackLine.join(' · '))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar projetos/i })).toHaveAttribute('href', '#projects');
    expect(screen.getAllByRole('link', { name: /GitHub/i }).length).toBeGreaterThan(0);
  });

  it('o conteudo essencial esta no HTML, sem depender de animacao ou hover', () => {
    mockGithub(true);
    const { container } = renderHome();
    projects.forEach((p) => expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument());
    const stack = within(container.querySelector<HTMLElement>('#stack')!);
    stackLayers.forEach((l) => expect(stack.getByText(l.label, { selector: 'h3' })).toBeInTheDocument());
    expect(screen.getByRole('link', { name: new RegExp(developerInfo.email) })).toHaveAttribute('href', `mailto:${developerInfo.email}`);
  });

  it('todo link do menu tem uma secao com o id correspondente', () => {
    mockGithub(true);
    const { container } = renderHome();
    navLinks.forEach(({ href }) => {
      expect(container.querySelector(href), href).not.toBeNull();
    });
  });

  it('mostra os repositorios descobertos automaticamente, com links seguros', () => {
    mockGithub(true);
    const { container } = renderHome();
    const section = container.querySelector<HTMLElement>('[aria-labelledby="more-projects-title"]');
    if (!discovered.length) return expect(section).toBeNull();
    expect(section).not.toBeNull();
    discovered.forEach((d) => {
      const code = section!.querySelector<HTMLAnchorElement>(`a[href="https://github.com/${d.repo}"]`);
      expect(code, d.repo).not.toBeNull();
      expect(code!.rel).toContain('noreferrer');
      expect(within(section!).getByText(d.title)).toBeInTheDocument();
    });
  });

  it('tem uma ancora por projeto, e seguranca e testes nao sao mais secoes separadas', () => {
    mockGithub(true);
    const { container } = renderHome();
    projects.map((p) => `#project-${p.id}`).forEach((id) => {
      expect(container.querySelector(id), id).not.toBeNull();
    });
    expect(container.querySelector('#security')).toBeNull();
    expect(container.querySelector('#quality')).toBeNull();
  });

  it('o topo nao tem convite de orcamento: ele fica em /servicos, ligado pelo contato', () => {
    mockGithub(true);
    const { container } = renderHome();
    const hero = container.querySelector<HTMLElement>('#hero')!;
    expect(hero.querySelector('a[href^="https://wa.me/"]')).toBeNull();
    expect(container.querySelector('#contact a[href="/servicos"]')).not.toBeNull();
  });

  it('renderiza as secoes na mesma ordem do menu', () => {
    mockGithub(true);
    const { container } = renderHome();
    const ids = [...container.querySelectorAll('section[id]')].map((s) => s.id);
    const menuIds = navLinks.map((l) => l.href.slice(1)).filter((id) => id !== 'hero' || ids.includes('hero'));
    expect(ids.filter((id) => menuIds.includes(id))).toEqual(menuIds);
  });

  it('links externos abrem em nova aba com rel seguro e avisam leitores de tela', () => {
    mockGithub(true);
    const { container } = renderHome();
    const blank = [...container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')];
    expect(blank.length).toBeGreaterThan(5);
    blank.forEach((a) => expect(a.rel, a.href).toContain('noreferrer'));
  });

  it('nao usa barras de porcentagem de skill', () => {
    mockGithub(true);
    const { container } = renderHome();
    expect(container.querySelectorAll('[role="progressbar"], progress, meter').length).toBe(0);
    expect(container.textContent).not.toMatch(/\b\d{2}\s?%/);
  });

  it('selecionar uma tecnologia mostra onde foi usada e com o que conecta', () => {
    mockGithub(true);
    const { container } = renderHome();
    const stack = within(container.querySelector<HTMLElement>('#stack')!);
    fireEvent.click(stack.getByRole('button', { name: /^PostgreSQL/ }));
    expect(stack.getByRole('button', { name: /^PostgreSQL/ })).toHaveAttribute('aria-pressed', 'true');
    const panel = within(container.querySelector<HTMLElement>('#stack [aria-live="polite"]')!);
    expect(panel.getByText('Conecta com')).toBeInTheDocument();
    expect(panel.getByText(/Prisma/)).toBeInTheDocument();
  });

  it('o contato fica enxuto: e-mail, LinkedIn e os curriculos, sem formulario', () => {
    mockGithub(true);
    const { container } = renderHome();
    const contact = within(container.querySelector<HTMLElement>('#contact')!);
    expect(contact.getByRole('link', { name: new RegExp(developerInfo.email) })).toHaveAttribute('href', `mailto:${developerInfo.email}`);
    expect(contact.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', developerInfo.socials.linkedin);
    const cvs = within(container.querySelector<HTMLElement>('#curriculos')!);
    const links = cvs.getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(cvOptions.map((c) => c.href));
    links.forEach((l) => expect(l).toHaveAttribute('download'));
    cvOptions.forEach((c) => expect(cvs.getByText(c.label)).toBeInTheDocument());
    expect(container.querySelector('#contact form')).toBeNull();
    expect(container.querySelector('#github')).toBeNull();
  });
});

describe('NotFound', () => {
  it('renderiza a pagina 404 com link de volta', () => {
    render(<NotFound />);
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
  });
});

describe('pagina 404 e tela de erro', () => {
  it('so a raiz e a Home; o resto e 404', async () => {
    const { isHomePath } = await import('@/lib/route');
    expect(isHomePath('/')).toBe(true);
    expect(isHomePath('/index.html')).toBe(true);
    expect(isHomePath('/projetos')).toBe(false);
    expect(isHomePath('/cv.pdf')).toBe(false);
  });

  it('a tela de erro fala o idioma do site e leva para a Home', async () => {
    const { ErrorBoundary } = await import('@/components/ErrorBoundary');
    const Boom = () => {
      throw new Error('boom');
    };
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    spy.mockRestore();
    expect(screen.getByRole('alert')).toHaveTextContent('Algo deu errado');
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  });
});
