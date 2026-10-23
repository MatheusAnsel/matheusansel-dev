import { useReducedMotion } from '@/hooks/useMotionPrefs';

const POSTER = '/bg/hero-bg-poster.jpg';

/**
 * Fundo fixo do site inteiro: um video curto em loop (convertido do GIF original, ~0,5 MB em vez
 * de 6,6 MB) atras de uma camada escura que mantem o texto legivel. Quem pede menos movimento ou
 * esta no modo leve (sem aceleracao de hardware) ve so o primeiro quadro, parado.
 */
export function SiteBackground() {
  const still = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      {still ? (
        <img src={POSTER} alt="" decoding="async" className="size-full object-cover object-[70%_center]" />
      ) : (
        <video
          className="size-full object-cover object-[70%_center]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={POSTER}
          disablePictureInPicture
        >
          <source src="/bg/hero-bg.webm" type="video/webm" />
          <source src="/bg/hero-bg.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
    </div>
  );
}
