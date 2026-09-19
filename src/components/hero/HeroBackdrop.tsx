import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import heroPortrait from '@/assets/hero-portrait.jpg';

/**
 * Fundo interativo do Hero: retrato (foto original, sem retoque) + camadas que reagem ao mouse.
 * Movimento sutil, com spring, respeitando prefers-reduced-motion.
 */
export function HeroBackdrop() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });

  const portraitX = useTransform(sx, [-1, 1], [18, -18]);
  const portraitY = useTransform(sy, [-1, 1], [12, -12]);
  const glowX = useTransform(sx, [-1, 1], [-60, 60]);
  const glowY = useTransform(sy, [-1, 1], [-40, 40]);
  const gridX = useTransform(sx, [-1, 1], [-10, 10]);
  const gridY = useTransform(sy, [-1, 1], [-8, 8]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  // O retrato e uma foto real (fundo de agua e ceu), sem bordas escuras: as quatro bordas
  // precisam esmaecer para a imagem nao aparecer como um retangulo sobre o fundo preto.
  const portraitMask = [
    'linear-gradient(to right, transparent 2%, rgba(0,0,0,0.55) 38%, black 72%)',
    'linear-gradient(to left, transparent 0%, black 12%)',
    'linear-gradient(to bottom, transparent 0%, black 16%, black 78%, transparent 100%)',
  ].join(', ');

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      {/* grade técnica sutil */}
      <motion.div style={{ x: gridX, y: gridY }} className="absolute -inset-8 opacity-[0.22]">
        <div
          className="size-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(var(--foreground) / 0.12) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.12) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(80% 60% at 50% 40%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(80% 60% at 50% 40%, black, transparent 75%)',
          }}
        />
      </motion.div>

      {/* retrato */}
      <motion.div
        style={{ x: portraitX, y: portraitY }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 right-[2%] -translate-y-1/2 h-[62vh] md:h-[74vh] lg:h-[82vh] w-auto"
      >
        <img
          src={heroPortrait}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-auto max-w-none object-contain opacity-50 md:opacity-75 saturate-0 contrast-110 brightness-105"
          style={{
            maskImage: portraitMask,
            WebkitMaskImage: portraitMask,
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </motion.div>


      {/* brilho que segue o cursor */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute top-1/4 right-[18%] size-[46rem] rounded-full blur-[120px] opacity-[0.14]"
      >
        <div className="size-full rounded-full bg-primary" />
      </motion.div>

      {/* vinheta / fade para o conteúdo */}
      <div className="absolute inset-0 bg-[radial-gradient(75%_85%_at_0%_50%,hsl(var(--background))_35%,transparent_78%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
