// Idioma do site (portugues ou ingles), guardado no navegador como a escolha de tema costuma ser.
// Store minima para useSyncExternalStore: sem provider, funciona igual no pre-render (sempre pt).

import { servicesContent } from '@/content/services';
import { currentPage } from './route';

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

let current: Lang = readStored();

const meta = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Matheus Ansel',
    description:
      'Matheus Ansel, analista de sistemas e desenvolvedor full stack com especialidade em back-end, no Rio de Janeiro. Node.js, TypeScript, React e PostgreSQL, com sistema em produção para cliente real, testes e CI. Projetos, currículos e contato.',
  },
  en: {
    htmlLang: 'en',
    title: 'Matheus Ansel',
    description:
      'Matheus Ansel, systems analyst and full stack developer specialized in back-end, based in Rio de Janeiro. Node.js, TypeScript, React and PostgreSQL, with a system in production for a real client, tests and CI. Projects, résumés and contact.',
  },
} as const;

/** Titulo e descricao da pagina no idioma pedido (a Home ou /servicos). */
export function metaFor(lang: Lang, page = currentPage()) {
  const base = meta[lang];
  return page === 'services' ? { ...base, ...servicesContent[lang].meta } : base;
}

/** Ajusta <html lang>, o titulo e a descricao da aba ao idioma atual. */
export function applyDocumentLang(lang: Lang = current) {
  if (typeof document === 'undefined') return;
  const m = metaFor(lang);
  document.documentElement.lang = m.htmlLang;
  document.title = m.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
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
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* navegacao privada ou armazenamento bloqueado: vale so para esta visita */
  }
  applyDocumentLang(lang);
  listeners.forEach((l) => l());
}

export const toggleLang = () => setLang(current === 'pt' ? 'en' : 'pt');
