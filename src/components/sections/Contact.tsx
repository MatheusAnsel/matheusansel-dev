import { Download, FileText, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useContent } from '@/hooks/useContent';
import { Reveal } from '@/components/common/Reveal';

const secondary =
  'inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 font-medium hover:border-white transition-colors min-h-11';

/** Contato enxuto: e-mail, WhatsApp, LinkedIn e os quatro curriculos por tipo de vaga. O CV em ingles fica como link de texto. */
export function Contact() {
  const { contactContent, cvOptions, developerInfo, whatsappContent, whatsappHref, uiText } = useContent();
  const { buttons, cvs } = contactContent;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 md:py-28 px-6 lg:px-8 border-t border-border overflow-hidden">
      <div className="relative max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 id="contact-title" className="text-5xl md:text-7xl font-bold tracking-tight">
            {contactContent.title}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{contactContent.description}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${developerInfo.email}`}
              data-track="contato_email"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/85 transition min-h-11"
            >
              <Mail aria-hidden className="size-4" /> {developerInfo.email}
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" data-track="contato_whatsapp" className={secondary}>
              <FaWhatsapp aria-hidden className="size-4 text-[#25D366]" /> {whatsappContent.contactLabel}
              <span className="sr-only">{uiText.newTab}</span>
            </a>
            <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" data-track="contato_linkedin" className={secondary}>
              <Linkedin aria-hidden className="size-4" /> {buttons.linkedin.label}
              <span className="sr-only">{uiText.newTab}</span>
            </a>
          </div>

          <div id="curriculos" className="mt-12 scroll-mt-28 text-left">
            <h3 className="text-center text-2xl font-semibold tracking-tight">{cvs.title}</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground">{cvs.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {cvOptions.map((cv) => (
                <li key={cv.id}>
                  <a
                    href={cv.href}
                    download
                    data-track={`contato_cv_${cv.id}`}
                    className="group flex h-full items-start gap-3 rounded-2xl border border-white/15 p-4 hover:border-white transition-colors min-h-11"
                  >
                    <FileText aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground group-hover:text-signal" />
                    <span className="min-w-0">
                      <span className="block font-semibold">{cv.label}</span>
                      <span className="mt-1 block text-sm text-muted-foreground leading-snug">{cv.description}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-foreground/90">
                        <Download aria-hidden className="size-4" /> {cvs.download}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={developerInfo.cvEnUrl}
            download
            data-track="contato_cv_en"
            className="mt-4 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 decoration-border hover:text-signal hover:decoration-signal transition-colors"
          >
            {buttons.cvEn.label}
          </a>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Phone aria-hidden className="size-4" /> {developerInfo.phone}</span>
            <span className="inline-flex items-center gap-2"><MapPin aria-hidden className="size-4" /> {developerInfo.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
