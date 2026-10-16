import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import Home from '@/pages/Home';

/**
 * HTML da Home, gerado no build (scripts/prerender.ts) e gravado dentro de #root. Serve a quem nao
 * executa JavaScript: robos de triagem de vagas, leitores de IA, previas de link e buscadores.
 * No navegador, o React assume o #root e desenha a pagina normalmente (sem hidratacao).
 *
 * So entra aqui o que renderiza sem navegador: efeitos (useEffect) nao rodam no servidor, entao
 * fundo 3D, observadores de scroll e a chamada a API do GitHub ficam de fora, como esperado.
 */
export function renderHome(): string {
  return renderToString(
    <StaticRouter location="/">
      <SkipToContent />
      <Layout>
        <Home />
      </Layout>
    </StaticRouter>,
  );
}
