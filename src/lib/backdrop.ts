// Pausa do fundo animado, escolhida pelo visitante (WCAG 2.2.2: movimento automatico por mais de
// 5 segundos precisa de um jeito de pausar). A escolha fica salva so neste navegador.

const KEY = 'backdrop:paused';

type Listener = () => void;
const listeners = new Set<Listener>();

let paused = false;
try {
  paused = localStorage.getItem(KEY) === '1';
} catch {
  // Armazenamento bloqueado: a pausa vale so ate recarregar a pagina.
}

export const isBackdropPaused = (): boolean => paused;

export function setBackdropPaused(value: boolean): void {
  if (paused === value) return;
  paused = value;
  try {
    localStorage.setItem(KEY, value ? '1' : '0');
  } catch {
    // ver acima
  }
  listeners.forEach((l) => l());
}

export const subscribeBackdrop = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
