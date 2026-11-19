import { ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';
import { WhatsappBanner } from '@/components/common/WhatsappCta';
import { Reveal } from '@/components/common/Reveal';
import { CountUp } from '@/components/common/CountUp';

const secondary =
  'fill-hover inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 font-medium min-h-11';

// GitHub e LinkedIn sao ligacoes secundarias: icones de 44 px, que tambem estao no menu e no rodape.
const iconLink =
  'inline-flex items-center justify-center size-11 rounded-full text-muted-foreground hover:text-signal hover:bg-secondary transition-colors';

/**
 * Topo: no desktop o retrato ocupa o lado direito e se dissolve no preto, o texto fica a esquerda e o
 * nome atravessa a base numa faixa em movimento. Abaixo de 1024 px o retrato vira uma faixa baixa,
 * para cargo, resumo e "Explorar projetos" caberem na primeira tela. Ordem do texto: cargo e prova
 * primeiro, convite de orcamento depois dos botoes. O <h1> e a primeira passagem do nome; as
 * repeticoes sao decorativas (aria-hidden).
 */
export function Hero() {
  const { developerInfo, heroContent, uiText } = useContent();
  const t = useMotionText();
  const { ctas, proof } = heroContent;
  const name = `${developerInfo.firstName} ${developerInfo.lastName}`;
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="relative flex flex-col lg:min-h-svh">
        <Reveal className="hero-photo pointer-events-none relative h-[30svh] min-h-52 w-full sm:h-[34svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[min(100svh,60vw)]">
          <img
            src="/about/matheus-ansel-1254.webp"
            srcSet="/about/matheus-ansel-640.webp 640w, /about/matheus-ansel-1254.webp 1254w"
            sizes="(min-width: 1024px) 60vw, 100vw"
            alt={t.portrait(developerInfo.name)}
            width={1254}
            height={1254}
            {...{ fetchpriority: 'high' }}
            decoding="async"
            className="block h-full w-full object-cover object-[50%_30%]"
          />
        </Reveal>

        <div className="relative order-3 mx-auto w-full max-w-6xl flex-1 px-6 pb-6 pt-4 lg:order-2 lg:px-8 lg:pb-4 lg:pt-28">
          <div className="max-w-xl">
            <Reveal delay={100}>
              <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/60" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                {t.location}
              </p>
              <p className="text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">{developerInfo.role}</p>
              <p className="mt-3 text-base text-muted-foreground">{developerInfo.stackLine.join(' · ')}</p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">{developerInfo.heroIntro}</p>
            </Reveal>

            <Reveal delay={300} className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={ctas.projects.href}
                data-track="hero_explorar_projetos"
                data-magnetic=""
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-white/85"
              >
                {ctas.projects.label}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={ctas.cv.href} data-track="hero_cv" className={secondary}>
                <FileText aria-hidden className="size-4" /> {ctas.cv.label}
              </a>
              <span className="flex items-center gap-1 sm:ml-1">
                <a href={ctas.github.href} target="_blank" rel="noreferrer" data-track="hero_github" className={iconLink} aria-label={`${ctas.github.label}${uiText.newTab}`}>
                  <Github aria-hidden className="size-5" />
                </a>
                <a href={ctas.linkedin.href} target="_blank" rel="noreferrer" data-track="hero_linkedin" className={iconLink} aria-label={`${ctas.linkedin.label}${uiText.newTab}`}>
                  <Linkedin aria-hidden className="size-5" />
                </a>
              </span>
            </Reveal>

            <Reveal delay={400}>
              <WhatsappBanner className="mt-8" />
            </Reveal>
          </div>
        </div>

        <Reveal delay={250} className="name-marquee relative order-2 -mt-14 lg:order-3 lg:mt-0 lg:pb-4">
          <div className="name-track">
            <h1 id="hero-title">{name}</h1>
            <span aria-hidden>—</span>
          </div>
          <div aria-hidden className="name-track">
            <span>{name}</span>
            <span>—</span>
          </div>
          <div aria-hidden className="name-track">
            <span>{name}</span>
            <span>—</span>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-10 lg:px-8 md:pb-20">
        <Reveal as="ul" delay={500} aria-label={uiText.heroProof} className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
          {proof.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="group block h-full border-t border-border pr-2 pt-4 transition-colors hover:border-signal/60">
                <span className="eyebrow transition-colors group-hover:!text-signal">{item.label}</span>
                <CountUp text={item.text} className="mt-2 block text-sm leading-snug text-foreground/90 sm:text-[0.9375rem]" />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
