import { Reveal } from '@/components/common/Reveal';
import { useContent } from '@/hooks/useContent';

export function About() {
  const { aboutBullets, aboutContent, workStyle } = useContent();
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-12 max-w-3xl">
          <Reveal>
            <h2 id="about-title" className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-balance">{aboutContent.title}</h2>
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
