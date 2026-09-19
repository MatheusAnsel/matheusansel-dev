import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { contactContent, developerInfo } from '@/content';
import { buildMailto } from '@/lib/mailto';
import { fade } from '@/components/common/motion';

const inputClass =
  'bg-input border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring/60';

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const { label, copied: copiedLabel } = contactContent.buttons.copyEmail;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard indisponivel (http, permissao negada): abre o cliente de e-mail.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface text-sm hover:bg-secondary transition-colors min-h-11"
      aria-label="Copiar e-mail"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? copiedLabel : label}
    </button>
  );
}

function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' });
  const set = (field: keyof typeof state) => (e: { target: { value: string } }) =>
    setState((s) => ({ ...s, [field]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailto({
      to: developerInfo.email,
      subject: contactContent.form.subject,
      ...state,
    });
  };

  const { form } = contactContent;
  return (
    <form onSubmit={onSubmit} className="mt-10 surface rounded-2xl p-6 card-shadow grid gap-4 text-left">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="grid gap-2 text-sm">
          <span className="text-muted-foreground">{form.name}</span>
          <input required value={state.name} onChange={set('name')} className={`${inputClass} min-h-11`} />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-muted-foreground">{form.email}</span>
          <input required type="email" value={state.email} onChange={set('email')} className={`${inputClass} min-h-11`} />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        <span className="text-muted-foreground">{form.message}</span>
        <textarea required rows={5} value={state.message} onChange={set('message')} className={`${inputClass} resize-y`} />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-colors min-h-11"
      >
        <Mail className="size-4" /> {form.submit}
      </button>
    </form>
  );
}

export function Contact() {
  const secondary =
    'inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-colors min-h-11';
  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 lg:px-8 border-t border-border overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'var(--gradient-fade)' }} />
      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div {...fade}>
          <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground mb-4">{contactContent.eyebrow}</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            {contactContent.titlePrefix}
            <span className="text-muted-foreground/70">{contactContent.titleHighlight}</span>
            {contactContent.titleSuffix}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{contactContent.description}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${developerInfo.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-colors min-h-11"
            >
              <Mail className="size-4" /> {developerInfo.email}
            </a>
            <CopyEmail email={developerInfo.email} />
            <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" className={secondary}>
              <Linkedin className="size-4" /> {contactContent.buttons.linkedin.label}
            </a>
            <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" className={secondary}>
              <Github className="size-4" /> {contactContent.buttons.github.label}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Phone className="size-4" /> {developerInfo.phone}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="size-4" /> {developerInfo.location}</span>
          </div>

          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
