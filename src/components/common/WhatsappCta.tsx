import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useContent } from '@/hooks/useContent';
import { cn } from '@/lib/utils';

/**
 * Botao flutuante de orcamento pelo WhatsApp, so na pagina /servicos (a Home fala com recrutador).
 * Aparece depois que a pessoa sai do topo, fica no canto inferior direito e some quando a secao
 * final (`endId`) entra na tela, porque la ja ha botao de WhatsApp. So o icone; o nome acessivel diz o que faz.
 */
export function WhatsappFloat({ endId = 'orcamento' }: { endId?: string }) {
  const { services, servicesWhatsappHref, uiText } = useContent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const end = document.getElementById(endId);
      const endInView = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > window.innerHeight * 0.6 && !endInView);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [endId]);

  return (
    <a
      href={servicesWhatsappHref}
      target="_blank"
      rel="noreferrer"
      data-track="flutuante_whatsapp_orcamento"
      aria-label={`${services.whatsapp.ariaLabel}${uiText.newTab}`}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={cn(
        'fixed bottom-4 right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-white text-[#128C4A] shadow-lg shadow-black/40 transition-all duration-300 hover:bg-white/90 sm:bottom-6 sm:right-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <FaWhatsapp aria-hidden className="size-6" />
    </a>
  );
}
