import { Reveal } from '@/components/common/Reveal';
import { SplitWords } from '@/components/common/SplitWords';
import { useContent } from '@/hooks/useContent';

export function About() {
  const { aboutBullets, aboutContent, workStyle } = useContent();
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-border py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Titulo parado no desktop enquanto o texto passa ao lado. */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Reveal variant="mask">
            <h2 id="about-title" className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-7xl">
              <SplitWords text={aboutContent.title} />
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-4 list-disc pl-5 marker:text-signal">
            {aboutBullets.map((text, i) => (
              <Reveal as="li" key={text} delay={i * 50} className="text-lg leading-relaxed text-foreground/90">
                {text}
              </Reveal>
            ))}
          </ul>

          <Reveal className="tile mt-14 p-7 md:p-9">
            <h3 className="eyebrow mb-4">{workStyle.title}</h3>
            <ul className="grid gap-3 list-disc pl-5 text-sm leading-relaxed text-foreground/90 marker:text-signal md:text-base">
              {workStyle.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{workStyle.ai}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
