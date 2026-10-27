import { contentFor, type SiteContent } from '@/content/localized';
import { useLang } from './useLang';

/** Todo o texto do site no idioma escolhido (portugues por padrao). */
export const useContent = (): SiteContent => contentFor(useLang());
