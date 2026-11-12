import { heroShot, heroShotAltEn } from '@/content/heroShot';
import { useLang } from '@/hooks/useLang';
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { useContent } from '@/hooks/useContent';
import { WhatsappBanner } from '@/components/common/WhatsappCta';
import { Reveal } from '@/components/common/Reveal';
import { SplitWords } from '@/components/common/SplitWords';
import { CountUp } from '@/components/common/CountUp';


const secondary =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 font-medium hover:border-white transition-colors min-h-11';

// GitHub e LinkedIn sao ligacoes secundarias: icones de 44 px, que tambem estao no menu e no rodape.
const iconLink =
  'inline-flex items-center justify-center size-11 rounded-full text-muted-foreground hover:text-signal hover:bg-secondary transition-colors';

export function Hero() {
  const { developerInfo, heroContent, projects, uiText } = useContent();
  const lang = useLang();
  const { ctas, proof } = heroContent;
  // Lado direito do topo: a gestao da oficina (o projeto numero 1, com cliente real), em modo
  // demonstracao. E outra tela, diferente da captura do site que aparece no card do projeto logo abaixo.
  const lead = projects.find((p) => p.id === 'oficina') ?? projects[0];
  const leadShot = lead?.id === 'oficina' ? { ...heroShot, alt: lang === 'en' ? heroShotAltEn : heroShot.alt } : lead?.shots?.[0];
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <WhatsappBanner className="mb-6" />
              <p className="mb-6 max-w-xl text-base leading-snug text-muted-foreground">{heroContent.eyebrow}</p>
            </Reveal>

            <Reveal variant="mask" delay={60}>
              <h1 id="hero-title" className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter leading-[0.95]">
                <SplitWords text={`${developerInfo.firstName} ${developerInfo.lastName}`} />
              </h1>
            </Reveal>

            <Reveal delay={260}>
              <p className="mt-5 text-xl md:text-2xl text-foreground/90">{developerInfo.role}</p>
              <p className="mt-2 text-base text-muted-foreground">{developerInfo.stackLine.join(' · ')}</p>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">{developerInfo.heroIntro}</p>
            </Reveal>

            <Reveal delay={420} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={ctas.projects.href}
                data-track="hero_explorar_projetos"
                data-magnetic=""
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/85 min-h-12"
              >
                {ctas.projects.label}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={ctas.cv.href} data-track="hero_cv" className={secondary}>
                <Download aria-hidden className="size-4" /> {ctas.cv.label}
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
          </div>

          {leadShot && (
            <div className="lg:col-span-5">
              <a href={`#project-${lead.id}`} data-track="hero_captura" className="group block">
                <figure>
                  <Reveal variant="clip" delay={180} className="overflow-hidden rounded-[1.75rem] bg-[var(--surface)] transition-opacity group-hover:opacity-90">
                    <img
                      src={leadShot.src}
                      alt={leadShot.alt}
                      width={leadShot.width}
                      height={leadShot.height}
                      {...{ fetchpriority: "high" }}
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </Reveal>
                  <Reveal as="figcaption" delay={700} className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span><span className="text-foreground/90">{lead.title}</span><span className="text-muted-foreground"> · {lead.status}</span></span>
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted-foreground group-hover:text-signal" />
                  </Reveal>
                </figure>
              </a>
            </div>
          )}
        </div>

        <Reveal
          as="ul"
          delay={500}
          aria-label={uiText.heroProof}
          className="mt-12 md:mt-16 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4"
        >
          {proof.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group block h-full border-t border-border pt-4 pr-2 hover:border-signal/60 transition-colors"
              >
                <span className="eyebrow group-hover:!text-signal transition-colors">{item.label}</span>
                <CountUp text={item.text} className="mt-2 block text-sm sm:text-[0.9375rem] text-foreground/90 leading-snug" />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
