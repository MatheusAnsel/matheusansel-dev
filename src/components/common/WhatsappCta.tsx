import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useContent } from '@/hooks/useContent';
import { cn } from '@/lib/utils';

/**
 * Convite de orcamento no topo do site: "Tem uma ideia de site ou sistema? Peca um orcamento".
 * Abre o WhatsApp com a mensagem ja escrita.
 */
export function WhatsappBanner({ className }: { className?: string }) {
  const { whatsappContent: w, whatsappHref, uiText } = useContent();
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      data-track="hero_whatsapp_orcamento"
      className={cn(
        'group inline-flex max-w-full items-center gap-3 rounded-full border border-white/20 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-sm transition-colors hover:border-[#25D366]/70 min-h-11',
        className,
      )}
    >
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-black">
        <FaWhatsapp aria-hidden className="size-[1.1rem]" />
      </span>
      <span className="leading-snug">
        <span className="text-foreground/90">{w.question}</span>{' '}
        <span className="font-semibold text-foreground underline decoration-[#25D366]/60 underline-offset-4 group-hover:decoration-[#25D366]">
          {w.cta}
        </span>
      </span>
      <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
      <span className="sr-only">{uiText.newTab}</span>
    </a>
  );
}

/**
 * Botao flutuante do WhatsApp: aparece depois que a pessoa sai do topo (la o convite ja esta a
 * vista), fica no canto inferior direito e some quando o contato entra na tela (la ja ha botao de
 * WhatsApp). So o icone, para nao cobrir os botoes dos projetos; o nome acessivel diz o que faz.
 */
export function WhatsappFloat() {
  const { whatsappContent: w, whatsappHref, uiText } = useContent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      const contactInView = contact ? contact.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > window.innerHeight * 0.6 && !contactInView);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      data-track="flutuante_whatsapp_orcamento"
      aria-label={`${w.ariaLabel}${uiText.newTab}`}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={cn(
        'fixed bottom-4 right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-lg shadow-black/40 transition-all duration-300 hover:bg-[#3ee07a] sm:bottom-6 sm:right-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <FaWhatsapp aria-hidden className="size-6" />
    </a>
  );
}
