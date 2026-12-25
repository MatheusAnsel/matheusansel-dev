// Tema do site (escuro ou claro). A escolha fica guardada e vale nas proximas visitas; sem escolha, o padrao e claro.
// O script inline do index.html aplica a classe antes da primeira pintura (sem piscar); esta store
// mantem o React e o <html> em sincronia depois disso. Sem provider: no pre-render vale sempre 'light'.

export type Theme = 'dark' | 'light';

const KEY = 'theme';
const listeners = new Set<() => void>();

/** Cor da barra do navegador no celular, igual ao fundo de cada tema. */
export const THEME_COLOR: Record<Theme, string> = { dark: '#000000', light: '#ffffff' };

function readInitial(): Theme {
  if (typeof document !== 'undefined') {
    if (document.documentElement.classList.contains('dark')) return 'dark';
    if (document.documentElement.classList.contains('light')) return 'light';
  }
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

let current: Theme = readInitial();

/** Classe no <html>, color-scheme (barras de rolagem e campos nativos) e theme-color. */
export function applyDocumentTheme(theme: Theme = current) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('light', theme === 'light');
  root.classList.toggle('dark', theme === 'dark');
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
}

export const currentTheme = () => current;
export const serverTheme = (): Theme => 'light';

export function subscribeTheme(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function setTheme(theme: Theme) {
  if (theme === current) return;
  current = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* navegacao privada ou armazenamento bloqueado: vale so para esta visita */
  }
  applyDocumentTheme(theme);
  listeners.forEach((l) => l());
}

export const toggleTheme = () => setTheme(current === 'dark' ? 'light' : 'dark');
