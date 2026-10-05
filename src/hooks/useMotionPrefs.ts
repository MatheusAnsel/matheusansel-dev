import { useSyncExternalStore } from 'react';

function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener?.('change', cb);
      return () => mq.removeEventListener?.('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Visitante pediu menos movimento: desligamos tudo que nao seja essencial. */
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** Mouse de verdade (hover + ponteiro preciso). Em toque nao ha efeito de cursor. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
