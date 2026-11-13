// -------------------------------------------------------------------------
// NAVEGACAO — Links do header e rodape.
// -------------------------------------------------------------------------

export interface NavLink {
  name: string;
  href: string;
  /** Outras secoes que fazem parte deste item: o item fica ativo enquanto a pessoa esta nelas. */
  includes?: string[];
}

export const navLinks: NavLink[] = [
  { name: 'Inicio',   href: '#hero' },
  { name: 'Projetos', href: '#projects' },
  { name: 'Contato',  href: '#contact' },
];

/** Todos os ids de secao que o menu acompanha. */
export const navSectionIds = navLinks.flatMap((l) => [l.href.slice(1), ...(l.includes ?? [])]);

/** Href do item de menu que deve aparecer ativo para a secao informada. */
export const navHrefFor = (sectionId: string): string | undefined =>
  navLinks.find((l) => l.href.slice(1) === sectionId || l.includes?.includes(sectionId))?.href;

// Mantido por compatibilidade com localized.ts
export const headerCv = { label: 'Baixar CV', href: '#curriculos' };

export const footerText = {
  copyrightSuffix: 'Todos os direitos reservados.',
};
