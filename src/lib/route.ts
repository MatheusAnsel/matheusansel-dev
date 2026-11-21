/**
 * Duas paginas, sem roteador: "/" e a Home (para quem contrata CLT) e "/servicos" e a pagina de
 * servicos (para quem quer um site ou sistema). Qualquer outro caminho e 404.
 * No Cloudflare Pages, dist/servicos.html e servido em /servicos (sem barra no fim).
 */
export const isHomePath = (pathname: string) => pathname === '/' || pathname === '/index.html';

export const SERVICES_PATH = '/servicos';

export const isServicesPath = (pathname: string) =>
  pathname === SERVICES_PATH || pathname === `${SERVICES_PATH}/` || pathname === `${SERVICES_PATH}.html`;

export type Page = 'home' | 'services' | 'notFound';

export const pageFor = (pathname: string): Page =>
  isHomePath(pathname) ? 'home' : isServicesPath(pathname) ? 'services' : 'notFound';

/** Pagina atual. No servidor (pre-render) devolve a Home; o pre-render passa a pagina explicitamente. */
export const currentPage = (): Page => (typeof window === 'undefined' ? 'home' : pageFor(window.location.pathname));
