import { useContent } from '@/hooks/useContent';
import { useLang } from '@/hooks/useLang';

/**
 * Contact section — Dennis Snellenberg style: large "Let's work together" heading,
 * simple contact info, WhatsApp CTA and CV download links.
 */
export function Contact() {
  const c = useContent();
  const lang = useLang();

  return (
    <section id="contact" className="contact-sheet px-6 md:px-12 lg:px-20 py-32">
      <div className="max-w-[90rem] mx-auto">
        {/* Big heading */}
        <div data-reveal>
          <h2 className="text-[clamp(3rem,8vw,8rem)] font-medium tracking-[-0.04em] leading-none mb-16">
            {lang === 'en' ? (
              <>Let's work<br />together</>
            ) : (
              <>Vamos trabalhar<br />juntos</>
            )}
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left: description + CTA */}
          <div data-reveal style={{ '--d': '200ms' } as React.CSSProperties}>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              {c.contactContent.description}
            </p>

            {/* WhatsApp CTA */}
            <a
              href={c.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="fill-hover inline-flex items-center rounded-full border border-foreground/30 px-8 py-4 text-sm font-medium tracking-wide uppercase"
              aria-label={c.whatsappContent.ariaLabel}
            >
              {c.whatsappContent.cta}
            </a>
          </div>

          {/* Right: contact details + CVs */}
          <div data-reveal style={{ '--d': '400ms' } as React.CSSProperties}>
            <div className="space-y-6">
              {/* Contact links */}
              <div>
                <p className="eyebrow uppercase tracking-widest mb-3">
                  {lang === 'en' ? 'Contact details' : 'Contato'}
                </p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${c.developerInfo.email}`}
                    className="link-underline block text-lg"
                  >
                    {c.developerInfo.email}
                  </a>
                  <a
                    href={c.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline block text-lg"
                  >
                    {c.whatsappContent.contactLabel}
                  </a>
                </div>
              </div>

              {/* Socials */}
              <div>
                <p className="eyebrow uppercase tracking-widest mb-3">
                  {lang === 'en' ? 'Socials' : 'Redes'}
                </p>
                <div className="flex gap-6">
                  {[
                    { label: 'GitHub', href: c.developerInfo.socials.github },
                    { label: 'LinkedIn', href: c.developerInfo.socials.linkedin },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-lg"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* CV grid */}
              <div>
                <p className="eyebrow uppercase tracking-widest mb-3">
                  {c.contactContent.cvs.title}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {c.cvOptions.map((cv) => (
                    <a
                      key={cv.id}
                      href={cv.href}
                      download
                      className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {cv.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
