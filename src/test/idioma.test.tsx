import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { Contact } from '@/components/sections/Contact';
import { WhatsappFloat } from '@/components/common/WhatsappCta';
import Home from '@/pages/Home';
import { contentFor, developerInfo, projects, whatsappNumber } from '@/content';
import { currentLang, setLang } from '@/lib/lang';

const toggle = () => screen.getByRole('button', { name: /Mudar o site para inglês|Switch the site to Portuguese/ });

describe('botao de idioma (PT/EN)', () => {
  it('troca o site para ingles, guarda a escolha e volta para portugues', () => {
    render(<><Header /><Hero /></>);
    expect(screen.getByRole('link', { name: /Explorar projetos/ })).toBeInTheDocument();

    fireEvent.click(toggle());
    expect(currentLang()).toBe('en');
    expect(localStorage.getItem('lang')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Matheus Ansel | Systems Analyst and Full Stack Developer');
    expect(screen.getByRole('link', { name: /Explore projects/ })).toHaveAttribute('href', '#projects');
    expect(screen.getByText('Systems Analyst and Full Stack Developer')).toBeInTheDocument();
    expect(toggle()).toHaveAccessibleName('Switch the site to Portuguese');

    fireEvent.click(toggle());
    expect(currentLang()).toBe('pt');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(screen.getByRole('link', { name: /Explorar projetos/ })).toBeInTheDocument();
  });

  it('a pagina inteira renderiza em ingles com todos os projetos e secoes', () => {
    act(() => setLang('en'));
    const { container } = render(<Home />);
    const en = contentFor('en');
    en.projects.forEach((p) => expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument());
    expect(screen.getByRole('heading', { level: 2, name: 'From the database to the screen' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'About me' })).toBeInTheDocument();
    // Os ids das secoes nao mudam com o idioma: o menu continua funcionando.
    en.navLinks.forEach(({ href }) => expect(container.querySelector(href), href).not.toBeNull());
  });
});

describe('conteudo em ingles', () => {
  const pt = contentFor('pt');
  const en = contentFor('en');

  it('tem a mesma estrutura do portugues: mesmos projetos, na mesma ordem, com os mesmos links', () => {
    expect(en.projects.map((p) => p.id)).toEqual(projects.map((p) => p.id));
    en.projects.forEach((p, i) => {
      expect(p.repo).toBe(pt.projects[i].repo);
      expect(p.demo).toBe(pt.projects[i].demo);
      expect(p.stack).toEqual(pt.projects[i].stack);
      expect(p.pitch).not.toBe(pt.projects[i].pitch);
    });
    expect(en.navLinks.map((l) => l.href)).toEqual(pt.navLinks.map((l) => l.href));
    expect(en.experience).toHaveLength(pt.experience.length);
  });

  it('segue as mesmas regras do portugues: sem freelancer, sem nivel acima do real, sem metrica inventada', () => {
    const lower = JSON.stringify({ ...en, uiText: undefined }).toLowerCase();
    ['freelancer', 'senior', 'specialist', 'software architect', 'expert', '99%', '10x', 'enterprise'].forEach((w) =>
      expect(lower, w).not.toContain(w),
    );
    expect(en.developerInfo.role).toBe('Systems Analyst and Full Stack Developer');
    expect(en.developerInfo.stackLine).toEqual(developerInfo.stackLine);
  });

  it('o numero de testes do Syre e o mesmo nos dois idiomas', () => {
    expect(en.qualityStats.total).toBe(pt.qualityStats.total);
    expect(en.qualityStats.syreTotal).toBe(pt.qualityStats.syreTotal);
    const syre = String(en.qualityStats.syreTotal);
    expect(en.projects.find((p) => p.id === 'syre')!.points.some((pt) => pt.text.includes(syre))).toBe(true);
    const global = String(en.qualityStats.totalFloor);
    expect(en.heroContent.proof.some((x) => x.text.includes(global))).toBe(true);
  });
});

describe('orcamento pelo WhatsApp', () => {
  it('o numero do link e o telefone do perfil', () => {
    expect(whatsappNumber).toBe('5521986919858');
  });

  it('o contato da Home abre o WhatsApp com uma mensagem neutra, sem pedir orcamento', () => {
    const { container } = render(<Contact />);
    const link = container.querySelector<HTMLAnchorElement>('[data-track="contato_whatsapp"]')!;
    const url = new URL(link.getAttribute('href')!);
    expect(url.origin + url.pathname).toBe('https://wa.me/5521986919858');
    expect(url.searchParams.get('text')).not.toMatch(/orçamento/);
  });

  it('o contato tambem tem o botao do WhatsApp', () => {
    const { container } = render(<Contact />);
    const contact = within(container.querySelector<HTMLElement>('#contact')!);
    expect(contact.getByRole('link', { name: /WhatsApp: \(21\) 98691-9858/ }).getAttribute('href')).toMatch(/^https:\/\/wa\.me\/5521986919858\?text=/);
  });

  it('o botao flutuante so aparece depois de sair do topo', () => {
    render(<WhatsappFloat />);
    const btn = document.querySelector<HTMLAnchorElement>('[data-track="flutuante_whatsapp_orcamento"]')!;
    expect(btn).toHaveAttribute('aria-hidden', 'true');
    expect(btn).toHaveAttribute('tabindex', '-1');
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 2000, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });
    expect(btn).toHaveAttribute('aria-hidden', 'false');
    expect(btn).not.toHaveAttribute('tabindex');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});

describe('URL por idioma na Home', () => {
  it('/en e a Home, e /servicos continua sem versao em ingles', async () => {
    const { pageFor, isEnHomePath } = await import('@/lib/route');
    ['/en', '/en/', '/en.html'].forEach((p) => {
      expect(pageFor(p), p).toBe('home');
      expect(isEnHomePath(p), p).toBe(true);
    });
    expect(pageFor('/en/servicos')).toBe('notFound');
  });

  it('trocar o idioma na Home troca a URL entre "/" e "/en", mantendo a ancora', () => {
    act(() => setLang('pt'));
    window.history.replaceState(null, '', '/#projects');
    act(() => setLang('en'));
    expect(window.location.pathname).toBe('/en');
    expect(window.location.hash).toBe('#projects');
    act(() => setLang('pt'));
    expect(window.location.pathname).toBe('/');
  });

  it('em /servicos a URL nao muda com o idioma', () => {
    act(() => setLang('pt'));
    window.history.replaceState(null, '', '/servicos');
    act(() => setLang('en'));
    expect(window.location.pathname).toBe('/servicos');
    act(() => setLang('pt'));
    window.history.replaceState(null, '', '/');
  });
});
