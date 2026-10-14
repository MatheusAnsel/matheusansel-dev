import type { CSSProperties } from 'react';
import { Reveal } from '@/components/common/Reveal';
import { usePointerTilt } from '@/hooks/usePointerTilt';
import { cn } from '@/lib/utils';
import type { Layer } from '@/content';

interface LayerStackProps {
  layers: Layer[];
  label: string;
  /** hero: compacto e com mais profundidade; project: mostra as notas de cada camada. */
  variant?: 'hero' | 'project';
  /** Seletor de ancestral que define a area de escuta do cursor. */
  scope?: string;
  className?: string;
}

/**
 * Camadas de um sistema (frontend, API, dados...) flutuando em profundidade e ligadas por uma
 * linha com um pulso descendo. O 3D e CSS puro (perspective + translateZ) e some no mobile e com
 * prefers-reduced-motion; a informacao continua toda no HTML como uma lista ordenada.
 */
export function LayerStack({ layers, label, variant = 'project', scope, className }: LayerStackProps) {
  const ref = usePointerTilt<HTMLDivElement>(variant === 'hero' ? 9 : 5, scope);
  const step = variant === 'hero' ? 22 : 12;

  return (
    <div className={cn('scene', className)}>
      <div ref={ref} className="tilt">
        <ol aria-label={label} className="relative">
          {layers.map((layer, i) => (
            <li
              key={layer.label}
              className="layer"
              style={{ '--z': (layers.length - 1 - i) * step } as CSSProperties}
            >
              <Reveal delay={i * 90}>
                <div
                  className={cn(
                    'surface card-shadow rounded-lg border-l-2 border-l-signal/60',
                    variant === 'hero' ? 'px-4 py-3' : 'px-4 py-3.5 sm:px-5',
                  )}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-xs text-signal tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <h4 className="eyebrow !text-foreground/90">{layer.label}</h4>
                  </div>
                  <p className={cn('mono mt-1.5 text-foreground/90', variant === 'hero' ? 'text-[0.8125rem]' : 'text-sm')}>
                    {layer.tech.join(' · ')}
                  </p>
                  {variant === 'project' && layer.note && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{layer.note}</p>
                  )}
                </div>
              </Reveal>
              {i < layers.length - 1 && (
                <span className="spine" aria-hidden style={{ '--sd': `${i * 0.45}s` } as CSSProperties} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
