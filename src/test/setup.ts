import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { act, cleanup } from '@testing-library/react';
import { setLang } from '@/lib/lang';
import { setTheme } from '@/lib/theme';

afterEach(() => {
  cleanup();
  act(() => setLang('pt'));
  act(() => setTheme('light'));
  localStorage.clear();
  vi.restoreAllMocks();
});

// jsdom nao implementa estas APIs, usadas pelo layout e pelos hooks de scroll.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
});

// Observer que considera tudo visivel assim que e observado: reveals, secoes preguicosas
// (GitHub) e rastreio de projeto passam a rodar nos testes.
class ImmediateObserver {
  constructor(private cb: IntersectionObserverCallback) {}
  observe(target: Element) {
    this.cb([{ isIntersecting: true, target, intersectionRatio: 1 } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', ImmediateObserver);
vi.stubGlobal('ResizeObserver', NoopObserver);
window.scrollTo = () => {};
