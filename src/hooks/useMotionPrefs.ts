import { useSyncExternalStore } from 'react';
import { useLiteMode } from './useLiteMode';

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

/**
 * Visitante pediu menos movimento ou esta sem aceleracao de hardware (modo leve): desligamos
 * tudo que nao seja essencial.
 */
export const useReducedMotion = () => {
  const media = useMedia('(prefers-reduced-motion: reduce)');
  const lite = useLiteMode();
  return media || lite;
};

/** So a preferencia do sistema "reduzir movimento", sem contar o modo leve. */
export const usePrefersReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** Mouse de verdade (hover + ponteiro preciso). Em toque nao ha efeito de cursor. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
