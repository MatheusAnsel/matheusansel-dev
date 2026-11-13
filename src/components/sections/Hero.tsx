import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';

const greetingsPt = ['Ola', 'Hello', 'Bonjour', 'Ciao', 'Hola'];
const greetingsEn = ['Hello', 'Ola', 'Bonjour', 'Ciao', 'Hola'];

/**
 * Hero section inspired by Dennis Snellenberg: large rotating multilingual greetings,
 * a clean subtitle, profile photo bottom-right.
 */
export function Hero() {
  const lang = useLang();
  const c = useContent();
  const greetings = lang === 'en' ? greetingsEn : greetingsPt;

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-center px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-[90rem] w-full mx-auto">
        {/* Rotating greetings */}
        <div
          data-reveal
          style={{ '--d': '0ms' } as React.CSSProperties}
          className="mb-6"
        >
          <h1
            className="greeting-slider text-[clamp(4rem,12vw,11rem)] font-medium leading-none tracking-[-0.04em]"
            style={{ '--count': greetings.length } as React.CSSProperties}
          >
            <span className="greeting-track" aria-hidden="true">
              {greetings.map((g, i) => (
                <span key={i} className="greeting-item">{g}</span>
              ))}
            </span>
            <span className="sr-only">{c.developerInfo.name}</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          data-reveal
          style={{ '--d': '200ms' } as React.CSSProperties}
          className="max-w-2xl"
        >
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {lang === 'en'
              ? 'Backend and Full Stack Developer — building secure APIs, tested systems and complete web applications from Rio de Janeiro.'
              : 'Desenvolvedor Backend e Full Stack — construindo APIs seguras, sistemas testados e aplicacoes web completas do Rio de Janeiro.'}
          </p>
        </div>

        {/* CTA */}
        <div
          data-reveal
          style={{ '--d': '400ms' } as React.CSSProperties}
          className="mt-10"
        >
          <a
            href="#contact"
            className="fill-hover inline-flex items-center rounded-full border border-foreground/30 px-8 py-4 text-sm font-medium tracking-wide uppercase"
          >
            {lang === 'en' ? 'Get in touch' : 'Fale comigo'}
          </a>
        </div>
      </div>

      {/* Profile photo — bottom right, Dennis Snellenberg style */}
      <div
        data-reveal="clip"
        style={{ '--d': '300ms' } as React.CSSProperties}
        className="hero-photo absolute bottom-12 right-6 md:right-12 lg:right-20"
      >
        <img
          src="/about/matheus-ansel-640.webp"
          srcSet="/about/matheus-ansel-160.webp 160w, /about/matheus-ansel-640.webp 640w, /about/matheus-ansel-1080.webp 1080w"
          sizes="(max-width: 640px) 120px, (max-width: 1024px) 200px, 280px"
          alt={c.developerInfo.name}
          width={640}
          height={640}
          className="hero-photo-img rounded-2xl object-cover"
          loading="eager"
        />
      </div>

      {/* Scroll indicator */}
      <div
        data-reveal
        style={{ '--d': '600ms' } as React.CSSProperties}
        className="absolute bottom-10 left-6 md:left-12 lg:left-20"
      >
        <div className="flex items-center gap-3 text-xs text-muted-foreground uppercase tracking-widest">
          <span className="block h-16 w-px bg-foreground/20 animate-pulse" />
          <span>{lang === 'en' ? 'Scroll down' : 'Role para baixo'}</span>
        </div>
      </div>
    </section>
  );
}
