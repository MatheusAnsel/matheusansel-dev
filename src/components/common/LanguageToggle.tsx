import { useContent } from '@/hooks/useContent';
import { toggleLang } from '@/lib/lang';
import { cn } from '@/lib/utils';

/**
 * Chave PT/EN no estilo das chaves de tema claro/escuro: um botao so, com a bolinha deslizando
 * para o idioma ativo. aria-label diz para onde o clique leva; o texto visivel mostra os dois.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, uiText } = useContent();
  const isEn = lang === 'en';
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={uiText.language.switchTo}
      title={uiText.language.switchTo}
      data-track={isEn ? 'idioma_pt' : 'idioma_en'}
      className={cn(
        'relative inline-flex h-11 shrink-0 items-center rounded-full border border-white/20 bg-background/60 p-1 text-xs font-semibold tracking-wide transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-white transition-transform duration-300 ease-out motion-reduce:transition-none',
          isEn && 'translate-x-full',
        )}
      />
      <span aria-hidden className={cn('relative z-10 w-9 text-center transition-colors', isEn ? 'text-muted-foreground' : 'text-black')}>
        PT
      </span>
      <span aria-hidden className={cn('relative z-10 w-9 text-center transition-colors', isEn ? 'text-black' : 'text-muted-foreground')}>
        EN
      </span>
    </button>
  );
}
