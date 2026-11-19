import { useEffect, useRef, useState, type RefObject } from 'react';
import { useFinePointer } from '@/hooks/useMotionPrefs';
import { useLiteMode } from '@/hooks/useLiteMode';
import type { Shot } from '@/content';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Previa flutuante da lista de projetos (so com mouse): ao passar por uma linha ([data-preview]),
 * a captura daquele projeto aparece e segue o cursor com um pequeno atraso; trocar de linha desliza
 * para a captura seguinte. E decorativa (as mesmas imagens estao nos detalhes de cada projeto) e nao
 * existe em toque, com "reduzir movimento" nem no modo leve. As imagens so sao pedidas ao servidor
 * depois que o mouse entra na lista pela primeira vez.
 */
export function ProjectPreview({ scope, shots, label }: { scope: RefObject<HTMLElement | null>; shots: (Shot | undefined)[]; label: string }) {
  const fine = useFinePointer();
  const reduced = useLiteMode(); // modo leve: sem aceleracao de hardware
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const enabled = fine && !reduced;

  useEffect(() => {
    const area = scope.current;
    const el = box.current;
    if (!enabled || !area || !el) return;
    let raf = 0;
    let shown = false;
    const pos = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };

    const frame = () => {
      pos.x = lerp(pos.x, pos.tx, 0.14);
      pos.y = lerp(pos.y, pos.ty, 0.14);
      pos.s = lerp(pos.s, pos.ts, 0.16);
      el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${pos.s.toFixed(3)})`;
      const moving = Math.abs(pos.x - pos.tx) > 0.2 || Math.abs(pos.y - pos.ty) > 0.2 || Math.abs(pos.s - pos.ts) > 0.002;
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const onMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const row = target?.closest<HTMLElement>('[data-preview]');
      const overAction = target?.closest('a, button');
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      if (row && !overAction) {
        setArmed(true);
        if (!shown) { pos.x = pos.tx; pos.y = pos.ty; shown = true; }
        pos.ts = 1;
        strip.current?.style.setProperty('--idx', row.dataset.preview ?? '0');
      } else {
        pos.ts = 0;
        shown = false;
      }
      kick();
    };
    const hide = () => { pos.ts = 0; shown = false; kick(); };

    area.addEventListener('pointermove', onMove, { passive: true });
    area.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', hide);
      window.removeEventListener('scroll', hide);
    };
  }, [enabled, scope]);

  if (!enabled) return null;
  return (
    <div ref={box} aria-hidden className="project-preview">
      <div ref={strip} className="project-preview-strip">
        {shots.map((s, i) => (
          <div key={i} className="project-preview-item">
            {armed && s && <img src={s.src} alt="" decoding="async" className="block h-full w-full object-cover object-top" />}
          </div>
        ))}
      </div>
      <span className="project-preview-label">{label}</span>
    </div>
  );
}
