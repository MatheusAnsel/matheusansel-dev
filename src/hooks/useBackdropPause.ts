import { useCallback, useSyncExternalStore } from 'react';
import { isBackdropPaused, setBackdropPaused, subscribeBackdrop } from '@/lib/backdrop';

/** Estado e controle da pausa do fundo animado. */
export function useBackdropPause(): [boolean, (value: boolean) => void] {
  const paused = useSyncExternalStore(subscribeBackdrop, isBackdropPaused, () => false);
  const set = useCallback((value: boolean) => setBackdropPaused(value), []);
  return [paused, set];
}
