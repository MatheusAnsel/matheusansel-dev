import { useSyncExternalStore } from 'react';
import { currentTheme, serverTheme, subscribeTheme, type Theme } from '@/lib/theme';

/**
 * Tema atual. Na hidratacao usa 'light', igual ao HTML pre-renderizado, e acompanha trocas feitas pelo usuario.
 */
export const useTheme = (): Theme => useSyncExternalStore(subscribeTheme, currentTheme, serverTheme);
