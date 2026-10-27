// Idioma do site (portugues ou ingles), guardado no navegador como a escolha de tema costuma ser.
// Store minima para useSyncExternalStore: sem provider, funciona igual no pre-render (sempre pt).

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
    title: 'Matheus Ansel | Desenvolvedor Backend e Full Stack',
    description:
      'Portfólio de Matheus Ansel, desenvolvedor backend e full stack com Node.js, React, Next.js, TypeScript e PostgreSQL. Projetos, trajetória e contato.',
  },
  en: {
    htmlLang: 'en',
    title: 'Matheus Ansel | Backend and Full Stack Developer',
    description:
      'Portfolio of Matheus Ansel, backend and full stack developer working with Node.js, React, Next.js, TypeScript and PostgreSQL. Projects, background and contact.',
  },
} as const;

/** Ajusta <html lang>, o titulo e a descricao da aba ao idioma atual. */
export function applyDocumentLang(lang: Lang = current) {
  if (typeof document === 'undefined') return;
  const m = meta[lang];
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
