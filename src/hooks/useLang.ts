import { useSyncExternalStore } from 'react';
import { currentLang, subscribeLang, type Lang } from '@/lib/lang';

/** Idioma atual do site. No servidor (pre-render) e sempre portugues. */
export const useLang = (): Lang => useSyncExternalStore(subscribeLang, currentLang, () => 'pt');
