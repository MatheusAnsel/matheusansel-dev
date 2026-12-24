/**
 * Duas paginas, sem roteador ("/en" e a mesma Home, em ingles): "/" e a Home (para quem contrata CLT) e "/servicos" e a pagina de
 * servicos (para quem quer um site ou sistema). Qualquer outro caminho e 404.
 * No Cloudflare Pages, dist/servicos.html e servido em /servicos (sem barra no fim).
 */
export const EN_HOME_PATH = '/en';

/** A Home em ingles tem URL propria (/en, servida de dist/en.html) para ser indexada separadamente. */
export const isEnHomePath = (pathname: string) =>
  pathname === EN_HOME_PATH || pathname === `${EN_HOME_PATH}/` || pathname === `${EN_HOME_PATH}.html`;

export const isHomePath = (pathname: string) =>
  pathname === '/' || pathname === '/index.html' || isEnHomePath(pathname);

export const SERVICES_PATH = '/servicos';

export const isServicesPath = (pathname: string) =>
  pathname === SERVICES_PATH || pathname === `${SERVICES_PATH}/` || pathname === `${SERVICES_PATH}.html`;

export const PROJECTS_PATH = '/projetos';
export const EN_PROJECTS_PATH = '/en/projetos';

export const isProjectsPath = (pathname: string) =>
  pathname === PROJECTS_PATH || pathname === `${PROJECTS_PATH}/` || pathname === `${PROJECTS_PATH}.html`;

export const isEnProjectsPath = (pathname: string) =>
  pathname === EN_PROJECTS_PATH || pathname === `${EN_PROJECTS_PATH}/` || pathname === `${EN_PROJECTS_PATH}.html`;

export type Page = 'home' | 'projects' | 'services' | 'notFound';

export const pageFor = (pathname: string): Page =>
  isHomePath(pathname) ? 'home' : isProjectsPath(pathname) || isEnProjectsPath(pathname) ? 'projects' : isServicesPath(pathname) ? 'services' : 'notFound';

/** Pagina atual. No servidor (pre-render) devolve a Home; o pre-render passa a pagina explicitamente. */
export const currentPage = (): Page => (typeof window === 'undefined' ? 'home' : pageFor(window.location.pathname));
