import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

// Um unico IntersectionObserver para todos os reveals. A animacao e so CSS (index.css,
// [data-reveal]); com prefers-reduced-motion o conteudo aparece direto, sem transicao.
// Variantes: "fade" (sobe e aparece), "mask" (palavras de um <SplitWords> sobem de uma mascara)
// e "clip" (imagem abre de baixo para cima com um zoom leve).
let observer: IntersectionObserver | null = null;
const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.visible = 'true';
            observer?.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }
  return observer;
};

export type RevealVariant = 'fade' | 'mask' | 'clip';

type RevealProps = {
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
} & Record<string, unknown>;

export function Reveal({ as: Tag = 'div', variant = 'fade', delay = 0, className, children, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return (
    <Tag ref={ref} data-reveal={variant === 'fade' ? '' : variant} className={className} {...rest} style={{ ...style, '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
