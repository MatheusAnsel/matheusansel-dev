import { Suspense, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import Home from '@/pages/Home';
import ProjectsPage from '@/pages/Projects';
import Services from '@/pages/Services';
import { PageContext } from '@/hooks/usePage';
import type { Page } from '@/lib/route';
import NotFound from '@/pages/NotFound';
import { setRenderLang } from '@/lib/lang';

/**
 * HTML gerado no build (scripts/prerender.ts) e gravado dentro de #root. Serve a quem nao
 * executa JavaScript: robos de triagem de vagas, leitores de IA, previas de link e buscadores.
 * No navegador, o React hidrata o HTML da Home (src/main.tsx): a pagina ja aparece desenhada e o React
 * so liga os eventos, sem apagar e redesenhar tudo. Por isso a arvore aqui e a mesma do App.tsx
 * (ErrorBoundary, Layout e Suspense), so que com a pagina importada direto em vez de lazy.
 *
 * So entra aqui o que renderiza sem navegador: efeitos (useEffect) nao rodam no servidor, entao
 * observadores de scroll e efeitos de cursor ficam de fora, como esperado.
 */
function page(name: Page, children: ReactNode): string {
  return renderToString(
    <PageContext.Provider value={name}>
      <ErrorBoundary>
        <SkipToContent />
        <Layout>
          <Suspense fallback={<LoadingFallback />}>{children}</Suspense>
        </Layout>
      </ErrorBoundary>
    </PageContext.Provider>,
  );
}

export const renderHome = (): string => page('home', <Home />);

export const renderProjects = (): string => page('projects', <ProjectsPage />);

export function renderProjectsEn(): string {
  setRenderLang('en');
  try {
    return page('projects', <ProjectsPage />);
  } finally {
    setRenderLang('pt');
  }
}

/** Home em ingles (dist/en.html, servida em /en). Volta para portugues depois, mesmo se falhar. */
export function renderHomeEn(): string {
  setRenderLang('en');
  try {
    return page('home', <Home />);
  } finally {
    setRenderLang('pt');
  }
}

/** /servicos (dist/servicos.html): para quem quer um site ou sistema. */
export const renderServices = (): string => page('services', <Services />);

/** Pagina 404 (dist/404.html): o Cloudflare Pages a entrega com status 404 em caminhos que nao existem. */
export const renderNotFound = (): string => page('notFound', <NotFound />);
