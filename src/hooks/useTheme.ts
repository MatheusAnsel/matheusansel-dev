import { useSyncExternalStore } from 'react';
import { currentTheme, serverTheme, subscribeTheme, type Theme } from '@/lib/theme';

/**
 * Tema atual. Na hidratacao usa 'dark', igual ao HTML pre-renderizado, e logo depois troca para a
 * escolha guardada; a cor da pagina ja vem certa do script inline, entao so o icone do botao muda.
 */
export const useTheme = (): Theme => useSyncExternalStore(subscribeTheme, currentTheme, serverTheme);
