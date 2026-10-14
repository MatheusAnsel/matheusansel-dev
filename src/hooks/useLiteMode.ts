import { useSyncExternalStore } from 'react';
import { currentTier, subscribeTier } from '@/lib/perf';

/** Verdadeiro quando o site esta no modo leve (sem aceleracao de hardware ou maquina lenta). */
export const useLiteMode = () =>
  useSyncExternalStore(subscribeTier, () => currentTier() === 'lite', () => false);
