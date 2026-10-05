import { Reveal } from '@/components/common/Reveal';
import { aboutBullets, aboutContent, workStyle } from '@/content';
import portrait from '@/assets/projects/portrait.webp';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-4 order-last lg:order-first">
          <figure>
            <img
              src={portrait}
              alt={aboutContent.portraitAlt}
              width={720}
              height={748}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full max-w-sm rounded-2xl border border-white/10 saturate-0 contrast-110 elevated-shadow"
            />
          </figure>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow mb-4">{aboutContent.eyebrow}</p>
            <h2 id="about-title" className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-balance">{aboutContent.title}</h2>
          </Reveal>

          <ul className="mt-10 grid gap-5">
            {aboutBullets.map(({ icon: Icon, text }, i) => (
              <Reveal as="li" key={text} delay={i * 50} className="flex gap-4">
                <Icon aria-hidden className="mt-1 size-5 shrink-0 text-signal" />
                <span className="text-foreground/90 leading-relaxed">{text}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-14 rounded-2xl surface card-shadow p-6 md:p-8">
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
