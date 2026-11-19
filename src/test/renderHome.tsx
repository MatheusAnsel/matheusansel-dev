import { renderToString } from 'react-dom/server';
import { SiteShell } from '@/components/SiteShell';
import Home from '@/views/Home';
import NotFound from '@/views/NotFound';

/**
 * HTML da Home como o `next build` gera dentro do <body> (mesma arvore: SiteShell + pagina).
 * Usado pelos testes para conferir o que robos de triagem e buscadores leem sem JavaScript.
 */
export const renderHome = (): string => renderToString(<SiteShell><Home /></SiteShell>);

export const renderNotFound = (): string => renderToString(<SiteShell><NotFound /></SiteShell>);
