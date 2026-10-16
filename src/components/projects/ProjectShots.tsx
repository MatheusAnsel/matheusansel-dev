import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import type { Project } from '@/content';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const frame = 'overflow-hidden border border-border bg-card elevated-shadow';

/**
 * Capturas REAIS de cada projeto, em profundidade: a segunda captura fica num plano diferente e
 * ambas se deslocam em velocidades distintas com o scroll (--p do artigo pai). Nada aqui e mockup.
 */
export function ProjectShots({ project }: { project: Project }) {
  const { shots, shotKind, shotsCaption } = project;
  if (!shots?.length) return null;

  const img = (i: number, className: string) => (
    <img
      src={shots[i].src}
      alt={shots[i].alt}
      width={shots[i].width}
      height={shots[i].height}
      loading="lazy"
      decoding="async"
      className={cn('block h-auto w-full', className)}
    />
  );

  return (
    <figure className="scene">
      {shotKind === 'mobile' && (
        <div className="flex items-start justify-center gap-[6%] px-4 sm:px-10">
          <div className="depth w-[44%]" style={{ '--dy': -18 } as Vars}>
            <div className={cn(frame, 'rounded-[1.25rem]')}>{img(0, '')}</div>
          </div>
          <div className="depth mt-[12%] w-[44%]" style={{ '--dy': 22 } as Vars}>
            <div className={cn(frame, 'rounded-[1.25rem]')}>{img(1, '')}</div>
          </div>
        </div>
      )}

      {shotKind === 'desktop' && (
        <div className="relative pb-[16%]">
          <div className="depth w-[88%]" style={{ '--dx': -10, '--dy': -8 } as Vars}>
            <div className={cn(frame, 'rounded-md')}>{img(0, '')}</div>
          </div>
          <div className="depth absolute bottom-0 right-0 w-[68%]" style={{ '--dx': 18, '--dy': 12 } as Vars}>
            <div className={cn(frame, 'rounded-md')}>{img(1, '')}</div>
          </div>
        </div>
      )}

      {shotKind === 'single' && (
        <div className="depth" style={{ '--dx': -8 } as Vars}>
          <div className={cn(frame, 'rounded-md')}>{img(0, '')}</div>
        </div>
      )}

      {shotsCaption && <figcaption className="mt-4 text-sm text-muted-foreground">{shotsCaption}</figcaption>}
    </figure>
  );
}
