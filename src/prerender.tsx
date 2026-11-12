import { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import Home from '@/pages/Home';

/**
 * HTML da Home, gerado no build (scripts/prerender.ts) e gravado dentro de #root. Serve a quem nao
 * executa JavaScript: robos de triagem de vagas, leitores de IA, previas de link e buscadores.
 * No navegador, o React hidrata esse HTML (src/main.tsx): a pagina ja aparece desenhada e o React so
 * liga os eventos, sem apagar e redesenhar tudo. Por isso a arvore aqui e a mesma do App.tsx
 * (ErrorBoundary, roteador e Suspense), so que com a Home importada direto em vez de lazy.
 *
 * So entra aqui o que renderiza sem navegador: efeitos (useEffect) nao rodam no servidor, entao
 * fundo 3D, observadores de scroll e a chamada a API do GitHub ficam de fora, como esperado.
 */
export function renderHome(): string {
  return renderToString(
    <ErrorBoundary>
      <StaticRouter location="/">
        <SkipToContent />
        <Layout>
          <Suspense fallback={<LoadingFallback />}>
            {/* Sem <Routes>: ele nao gera HTML, e o StaticRouter vem de outra copia do react-router. */}
            <Home />
          </Suspense>
        </Layout>
      </StaticRouter>
    </ErrorBoundary>,
  );
}
