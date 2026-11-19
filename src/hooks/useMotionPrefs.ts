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

// A opcao do sistema "reduzir movimento" e ignorada de proposito: as animacoes rodam sempre.
// Os efeitos so desligam no modo leve (sem aceleracao de hardware): use useLiteMode.

/** Mouse de verdade (hover + ponteiro preciso). Em toque nao ha efeito de cursor. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
