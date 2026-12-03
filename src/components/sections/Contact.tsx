import { ArrowUpRight, Download, FileText, Linkedin, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useContent } from '@/hooks/useContent';
import { useMotionText } from '@/hooks/useMotionText';
import { Reveal } from '@/components/common/Reveal';
import { SplitWords } from '@/components/common/SplitWords';
import { SERVICES_PATH } from '@/lib/route';

const pill =
  'fill-hover inline-flex max-w-full items-center gap-2 px-5 py-4 rounded-full border border-foreground/25 font-medium min-h-11 sm:px-6';

/**
 * Fecho do site: uma "folha" mais clara com o topo arredondado que sobe por cima do conteudo, o
 * convite em letras grandes com a foto, um botao redondo para o WhatsApp, e-mail, LinkedIn
 * e os curriculos dos cargos-alvo (em ingles quando o site esta em EN). No fim, uma linha discreta
 * leva quem tem um negocio para /servicos.
 */
export function Contact() {
  const { contactContent, cvOptions, developerInfo, whatsappContent, whatsappHref, uiText } = useContent();
  const t = useMotionText();
  const { buttons, cvs } = contactContent;
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-sheet relative overflow-hidden pb-16 pt-20 md:pt-32">
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <p className="eyebrow mb-6">{contactContent.title}</p>
        <Reveal variant="mask">
          <h2 id="contact-title" className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="flex items-center gap-4 md:gap-6">
              <img src="/about/matheus-ansel-160.webp" alt="" width={160} height={160} loading="lazy" decoding="async" className="size-[0.85em] shrink-0 rounded-full object-cover" />
              <SplitWords text={t.contactTitle[0]} />
            </span>
            <span className="block"><SplitWords text={t.contactTitle[1]} /></span>
          </h2>
        </Reveal>

        <div className="relative mt-20 border-t border-foreground/20 md:mt-28">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            data-track="contato_fale_comigo"
            className="absolute right-6 top-0 inline-flex size-32 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-center font-semibold text-ink-foreground hover:bg-ink/90 md:right-[12%] md:size-44 md:text-lg"
          >
            <span>{t.talk}</span>
            <span className="sr-only">{uiText.newTab}</span>
          </a>
        </div>

        <Reveal className="pt-24 md:pt-28">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{contactContent.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${developerInfo.email}`} data-track="contato_email" className={pill}>
              <Mail aria-hidden className="size-4 shrink-0" /> {developerInfo.email}
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" data-track="contato_whatsapp" className={pill}>
              <FaWhatsapp aria-hidden className="size-4 text-[#25D366]" /> <span className="sr-only">WhatsApp: </span>{whatsappContent.contactLabel}
              <span className="sr-only">{uiText.newTab}</span>
            </a>
            <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" data-track="contato_linkedin" className={pill}>
              <Linkedin aria-hidden className="size-4" /> {buttons.linkedin.label} <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">{uiText.newTab}</span>
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div id="curriculos" className="mt-20 scroll-mt-28 border-t border-foreground/10 pt-12">
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{cvs.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{cvs.description}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {cvOptions.map((cv) => (
                <li key={cv.id}>
                  <a
                    href={cv.href}
                    download
                    data-track={`contato_cv_${cv.id}`}
                    className="group flex h-full min-h-11 flex-col gap-3 rounded-2xl border border-foreground/15 p-5 transition-colors hover:border-foreground"
                  >
                    <FileText aria-hidden className="size-5 shrink-0 text-muted-foreground group-hover:text-signal" />
                    <span className="block font-semibold">{cv.label}</span>
                    <span className="block text-sm leading-snug text-muted-foreground">{cv.description}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm text-foreground/90">
                      <Download aria-hidden className="size-4" /> {cvs.download}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mt-14 border-t border-foreground/10 pt-8 text-sm text-muted-foreground">
          {contactContent.services.text}{' '}
          <a href={SERVICES_PATH} data-track="contato_servicos" className="link-underline font-medium text-foreground">
            {contactContent.services.link}
          </a>
        </p>
      </div>
    </section>
  );
}
