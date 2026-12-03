import { Moon, Sun } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { useTheme } from '@/hooks/useTheme';
import { toggleTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

/**
 * Botao de tema: redondo, com a mesma borda da chave PT/EN, para caber no cabecalho do celular.
 * Mostra o icone do tema para onde o clique leva (sol no escuro, lua no claro), com uma rotacao
 * curta na troca. aria-label diz o destino; aria-pressed diz se o tema claro esta ligado.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { uiText } = useContent();
  const isLight = useTheme() === 'light';
  const label = isLight ? uiText.theme.toDark : uiText.theme.toLight;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      data-track={isLight ? 'tema_escuro' : 'tema_claro'}
      className={cn(
        'relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-foreground/20 bg-background/60 text-foreground transition-colors hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal',
        className,
      )}
    >
      <Sun
        aria-hidden
        strokeWidth={2}
        className={cn('absolute size-[1.15rem] transition-all duration-300 ease-out', isLight ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100')}
      />
      <Moon
        aria-hidden
        strokeWidth={2}
        className={cn('absolute size-[1.15rem] transition-all duration-300 ease-out', isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0')}
      />
    </button>
  );
}
