import { useSyncExternalStore } from 'react';
import { currentTheme, serverTheme, subscribeTheme, type Theme } from '@/lib/theme';

/**
 * Tema atual. Na hidratacao usa o tema claro padrao/HTML pre-renderizado e depois acompanha a escolha guardada.
 */
export const useTheme = (): Theme => useSyncExternalStore(subscribeTheme, currentTheme, serverTheme);
