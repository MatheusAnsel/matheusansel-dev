import { useSyncExternalStore } from 'react';
import { currentLang, currentRenderLang, subscribeLang, type Lang } from '@/lib/lang';

/**
 * Idioma atual do site. Na hidratacao usa o idioma em que o HTML foi pre-renderizado ("/" em
 * portugues, "/en" em ingles), para nao haver diferenca entre servidor e cliente.
 */
export const useLang = (): Lang => useSyncExternalStore(subscribeLang, currentLang, currentRenderLang);
