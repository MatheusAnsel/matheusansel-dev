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
 * Desliga os efeitos so no modo leve (sem aceleracao de hardware). A opcao do sistema
 * "reduzir movimento" e ignorada de proposito: as animacoes rodam sempre.
 */
export const useReducedMotion = () => useLiteMode();

/** Mouse de verdade (hover + ponteiro preciso). Em toque nao ha efeito de cursor. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
