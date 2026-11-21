import { createContext, useContext } from 'react';
import type { Page } from '@/lib/route';

/** Pagina sendo desenhada. O App e o pre-render fornecem; o menu e o rodape mudam conforme ela. */
export const PageContext = createContext<Page>('home');

export const usePage = (): Page => useContext(PageContext);
