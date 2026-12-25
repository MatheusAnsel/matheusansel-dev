import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, within } from '@testing-library/react';
import Services from '@/pages/Services';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageContext } from '@/hooks/usePage';
import { renderServices } from '@/prerender';
import { contentFor, projects } from '@/content';
import { formatPrice, pendingPrices, prices, servicesContent } from '@/content/services';
import { isHomePath, isServicesPath, pageFor } from '@/lib/route';
import { metaFor, setLang } from '@/lib/lang';

vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 403, json: async () => ({}) })));

afterEach(() => {
  act(() => setLang('pt'));
  localStorage.clear();
});

const renderServicesPage = () =>
  render(
    <PageContext.Provider value="services">
      <Header />
      <Services />
      <Footer />
    </PageContext.Provider>,
  );

describe('rotas', () => {
  it('/servicos e a pagina de servicos; o resto continua como antes', () => {
    ['/servicos', '/servicos/', '/servicos.html'].forEach((p) => expect(isServicesPath(p), p).toBe(true));
    expect(pageFor('/')).toBe('home');
    expect(pageFor('/servicos')).toBe('services');
    expect(pageFor('/servicos-antigo')).toBe('notFound');
    expect(isHomePath('/servicos')).toBe(false);
  });

  it('titulo e descricao proprios, nos dois idiomas', () => {
    expect(metaFor('pt', 'services').title).toBe(servicesContent.pt.meta.title);
    expect(metaFor('en', 'services').title).toBe(servicesContent.en.meta.title);
    expect(metaFor('pt', 'home').title).toBe('Matheus Ansel | Analista de Sistemas e Desenvolvedor Full Stack');
    expect(metaFor('en', 'home').title).toBe('Matheus Ansel | Systems Analyst and Full Stack Developer');
  });
});

describe('precos', () => {
  it('os quatro pacotes tem preco, e PT e EN tem os mesmos pacotes', () => {
    expect(pendingPrices()).toEqual([]);
    const ids = servicesContent.pt.packages.items.map((p) => p.id);
    expect(servicesContent.en.packages.items.map((p) => p.id)).toEqual(ids);
    expect(Object.keys(prices).sort()).toEqual([...ids].sort());
  });

  it('formata em reais, com faixa quando ha valor maximo', () => {
    expect(formatPrice('landing')).toBe('R$ 600');
    expect(formatPrice('site-seo')).toBe('R$ 1.200');
    expect(formatPrice('sistema')).toBe('R$ 3.500');
    expect(formatPrice('manutencao')).toBe('R$ 80–150');
    expect(formatPrice('inexistente')).toBeNull();
  });
});

describe('caminhos ate /servicos', () => {
  it('a Home leva a /servicos pelo menu do topo, pelo menu lateral, pelo contato e pelo rodape', () => {
    const { container } = render(
      <PageContext.Provider value="home">
        <Header />
        <Footer />
      </PageContext.Provider>,
    );
    ['header_servicos', 'header_servicos_mobile', 'footer_servicos'].forEach((track) => {
      expect(container.querySelector(`[data-track="${track}"]`), track).toHaveAttribute('href', '/servicos');
    });
  });
});

describe('pagina de servicos', () => {
  it('tem as secoes, os precos e todo botao de orcamento abre o WhatsApp com a mensagem de orcamento', () => {
    const { container } = renderServicesPage();
    ['pacotes', 'casos', 'como-funciona', 'duvidas', 'orcamento'].forEach((id) =>
      expect(container.querySelector(`#${id}`), id).not.toBeNull(),
    );
    const pacotes = within(container.querySelector<HTMLElement>('#pacotes')!);
    ['R$ 600', 'R$ 1.200', 'R$ 3.500', 'R$ 80–150'].forEach((p) => expect(pacotes.getByText(p)).toBeInTheDocument());
    expect(pacotes.getByText('ou entrada + mensalidade')).toBeInTheDocument();

    const wa = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')];
    expect(wa.length).toBeGreaterThanOrEqual(6);
    wa.forEach((a) => {
      expect(new URL(a.href).searchParams.get('text')).toMatch(/orçamento/);
      expect(a.getAttribute('rel')).toContain('noreferrer');
    });
  });

  it('os casos sao projetos reais do portfolio, com captura e link publicado', () => {
    const { container } = renderServicesPage();
    servicesContent.pt.cases.items.forEach((c) => {
      const p = projects.find((x) => x.id === c.projectId);
      expect(p, c.projectId).toBeDefined();
      const art = container.querySelector<HTMLElement>(`#caso-${c.projectId}`)!;
      expect(art.querySelector('img'), c.projectId).not.toBeNull();
      expect(art.querySelector(`a[href="${c.href ?? p!.demo}"]`), c.projectId).not.toBeNull();
    });
  });

  it('o menu troca para as secoes da pagina e o rodape volta ao portfolio', () => {
    const { container } = renderServicesPage();
    const header = container.querySelector('header')!;
    expect(header.querySelector('a[href="#pacotes"]')).not.toBeNull();
    expect(header.querySelector('a[href="#projects"]')).toBeNull();
    expect(header.querySelector('a[href="#orcamento"]')).not.toBeNull();
    expect(container.querySelector('footer a[href="/"]')).not.toBeNull();
  });

  it('em ingles, textos e mensagem do WhatsApp ficam em ingles', () => {
    act(() => setLang('en'));
    const { container } = renderServicesPage();
    expect(within(container).getByRole('heading', { level: 1 })).toHaveTextContent(servicesContent.en.hero.title);
    const wa = container.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!;
    expect(new URL(wa.href).searchParams.get('text')).toMatch(/quote/);
    expect(contentFor('en').services).toBe(servicesContent.en);
  });

  it('o pre-render traz um h1 so, as secoes e os precos, sem depender de JavaScript', () => {
    const html = renderServices();
    expect(html.match(/<h1/g)).toHaveLength(1);
    ['pacotes', 'casos', 'como-funciona', 'duvidas', 'orcamento'].forEach((id) => expect(html, id).toContain(`id="${id}"`));
    expect(html).toContain('R$ 1.200');
  });
});

describe('previa do link de /servicos', () => {
  it('tem imagem propria em public/, 1200x630', async () => {
    const { ogImage } = await import('@/content/services');
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const file = resolve(__dirname, '../../public', new URL(ogImage.url).pathname.slice(1));
    const png = readFileSync(file);
    // Largura e altura ficam nos bytes 16-23 do cabecalho IHDR do PNG.
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
    expect(ogImage.url).not.toContain('og-image.png');
  });
});

describe('abertura e transicao entre paginas', () => {
  // Roda o script inline do index.html (o mesmo que vai para /servicos) com location e
  // sessionStorage simulados, e devolve se a cortina "Ola" foi ligada.
  const runIntro = async (pathname: string, seen = false) => {
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf-8');
    const code = html.match(/<script>([\s\S]*?)<\/script>/)![1];
    const store = new Map<string, string>(seen ? [['intro-seen', '1']] : []);
    const classes = new Set<string>();
    const fakeDocument = {
      documentElement: {
        classList: {
          add: (c: string) => classes.add(c),
          remove: (c: string) => classes.delete(c),
        },
      },
    };
    const fakeSession = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    new Function('document', 'location', 'sessionStorage', code)(fakeDocument, { pathname, search: '' }, fakeSession);
    return { intro: classes.has('intro'), seen: store.get('intro-seen') === '1' };
  };

  it('/servicos nunca mostra a abertura e marca como vista', async () => {
    for (const p of ['/servicos', '/servicos/', '/servicos.html']) {
      expect(await runIntro(p), p).toEqual({ intro: false, seen: true });
    }
  });

  it('a Home continua com a abertura na primeira visita da sessao, e so nela', async () => {
    expect(await runIntro('/')).toEqual({ intro: true, seen: true });
    expect(await runIntro('/', true)).toEqual({ intro: false, seen: true });
  });

  it('a troca de pagina usa View Transitions, desligada no modo leve como o resto do site', async () => {
    const { readFileSync } = await import('node:fs');
    const { resolve } = await import('node:path');
    const css = readFileSync(resolve(__dirname, '../index.css'), 'utf-8');
    expect(css).toMatch(/@view-transition\s*\{\s*navigation:\s*auto;/);
    expect(css).toMatch(/:root\[data-perf="lite"\]::view-transition-new\(root\)\s*\{\s*animation:\s*none;/);
  });
});
