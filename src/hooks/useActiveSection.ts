import { useEffect, useState } from 'react';

/**
 * Id da secao que cruza o centro da tela, para destacar o item do menu.
 * O Header monta antes da Home (carregada sob demanda), entao espera as secoes aparecerem no DOM.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');

  useEffect(() => {
    const list = key.split('|');
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;

    const attach = () => {
      const els = list.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
      if (els.length < list.length) return false;
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      els.forEach((el) => io!.observe(el));
      return true;
    };

    if (!attach()) {
      mo = new MutationObserver(() => {
        if (attach()) mo?.disconnect();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      io?.disconnect();
      mo?.disconnect();
    };
  }, [key]);

  return active;
}
