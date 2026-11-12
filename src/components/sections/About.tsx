import { Reveal } from '@/components/common/Reveal';
import { SplitWords } from '@/components/common/SplitWords';
import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';

export function About() {
  const { aboutBullets, aboutContent, developerInfo, workStyle } = useContent();
  const lang = useLang();
  const alt = lang === 'en' ? `Portrait of ${developerInfo.name}` : `Retrato de ${developerInfo.name}`;
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Foto: fica parada no desktop enquanto o texto passa ao lado. */}
        <figure className="lg:col-span-5 lg:sticky lg:top-28 max-w-md lg:max-w-none">
          <Reveal variant="clip" className="overflow-hidden rounded-[1.75rem] bg-[var(--surface)]">
            <img
              src="/about/matheus-ansel-1080.webp"
              srcSet="/about/matheus-ansel-640.webp 640w, /about/matheus-ansel-1080.webp 1080w"
              sizes="(min-width: 1024px) 420px, (min-width: 448px) 448px, 100vw"
              alt={alt}
              width={1080}
              height={1080}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </Reveal>
          <Reveal as="figcaption" delay={400} className="mt-3 flex items-center justify-between gap-3 text-sm">
            <span className="text-foreground/90">{developerInfo.name}</span>
            <span className="text-muted-foreground">Rio de Janeiro</span>
          </Reveal>
        </figure>

        <div className="lg:col-span-7">
          <Reveal variant="mask">
            <h2 id="about-title" className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-balance">
              <SplitWords text={aboutContent.title} />
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-4 list-disc pl-5 marker:text-signal">
            {aboutBullets.map((text, i) => (
              <Reveal as="li" key={text} delay={i * 50} className="text-foreground/90 leading-relaxed">
                {text}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-14 tile p-7 md:p-9">
            <h3 className="eyebrow mb-4">{workStyle.title}</h3>
            <ul className="grid gap-3 text-sm md:text-base text-foreground/90 leading-relaxed list-disc pl-5 marker:text-signal">
              {workStyle.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm md:text-base text-muted-foreground leading-relaxed">{workStyle.ai}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
