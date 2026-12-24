// Idioma do site (portugues ou ingles), guardado no navegador como a escolha de tema costuma ser.
// Store minima para useSyncExternalStore: sem provider, funciona igual no pre-render (sempre pt).

import { servicesContent } from '@/content/services';
import { currentPage, EN_HOME_PATH, isEnHomePath, isEnProjectsPath } from './route';

export type Lang = 'pt' | 'en';

const KEY = 'lang';
const listeners = new Set<() => void>();

function readStored(): Lang {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

const SITE = 'https://matheusansel.com';
const path = () => (typeof window === 'undefined' ? '' : window.location.pathname);

/**
 * Idioma do HTML que veio pronto do servidor: /en e pre-renderizada em ingles, o resto em portugues.
 * E o valor que o React usa na hidratacao (getServerSnapshot), para casar com o HTML recebido; logo
 * depois ele troca para o idioma atual. No pre-render (Node) o script do build escolhe com setRenderLang.
 */
let renderLang: Lang = isEnHomePath(path()) || isEnProjectsPath(path()) ? 'en' : 'pt';
export const currentRenderLang = () => renderLang;
export function setRenderLang(lang: Lang) {
  renderLang = lang;
  current = lang;
}

function persist(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* navegacao privada ou armazenamento bloqueado: vale so para esta visita */
  }
}

// A URL manda: quem chega em /en (pelo Google ou por um link) ve ingles e a escolha fica guardada.
// Em "/" vale a escolha de uma visita anterior.
let current: Lang = renderLang === 'en' ? 'en' : readStored();
if (renderLang === 'en' && typeof window !== 'undefined') persist('en');

const meta = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Matheus Ansel | Analista de Sistemas e Desenvolvedor Full Stack',
    description:
      'Matheus Ansel, analista de sistemas e desenvolvedor full stack com especialidade em back-end, no Rio de Janeiro. Node.js, TypeScript, React e PostgreSQL, com sistema em produção para cliente real, testes e CI. Projetos, currículos e contato.',
    projectsTitle: 'Projetos | Matheus Ansel',
    projectsDescription: 'Projetos públicos de Matheus Ansel em desenvolvimento de software, dados, infraestrutura e suporte de TI.',
  },
  en: {
    htmlLang: 'en',
    title: 'Matheus Ansel | Systems Analyst and Full Stack Developer',
    description:
      'Matheus Ansel, systems analyst and full stack developer specialized in back-end, based in Rio de Janeiro. Node.js, TypeScript, React and PostgreSQL, with a system in production for a real client, tests and CI. Projects, résumés and contact.',
    projectsTitle: 'Projects | Matheus Ansel',
    projectsDescription: 'Public software, data, infrastructure and IT support projects by Matheus Ansel.',
  },
} as const;

/** Titulo e descricao da pagina no idioma pedido (a Home ou /servicos). */
export function metaFor(lang: Lang, page: 'home' | 'projects' | 'services' | 'notFound' = currentPage()) {
  const base = meta[lang];
  if (page === 'projects') return { htmlLang: base.htmlLang, title: base.projectsTitle, description: base.projectsDescription };
  return page === 'services' ? { ...base, ...servicesContent[lang].meta } : base;
}

/** Endereco da Home em cada idioma. */
export const homePathFor = (lang: Lang) => (lang === 'en' ? EN_HOME_PATH : '/');

/**
 * Na Home, mantem a URL igual ao idioma ("/" ou "/en") sem recarregar nem criar entrada no historico,
 * para o link copiado da barra abrir no idioma que a pessoa esta vendo. /servicos nao tem versao /en.
 */
function syncHomeUrl(lang: Lang) {
  if (typeof window === 'undefined' || currentPage() !== 'home') return;
  const target = homePathFor(lang);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${target}`);
  if (window.location.pathname === target) return;
  window.history.replaceState(window.history.state, '', `${target}${window.location.search}${window.location.hash}`);
}

/** Ajusta <html lang>, o titulo, a descricao da aba e a URL da Home ao idioma atual. */
export function applyDocumentLang(lang: Lang = current) {
  if (typeof document === 'undefined') return;
  const m = metaFor(lang);
  document.documentElement.lang = m.htmlLang;
  document.title = m.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
  syncHomeUrl(lang);
}

export const currentLang = () => current;

export function subscribeLang(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function setLang(lang: Lang) {
  if (lang === current) return;
  current = lang;
  persist(lang);
  applyDocumentLang(lang);
  listeners.forEach((l) => l());
}

export const toggleLang = () => setLang(current === 'pt' ? 'en' : 'pt');
