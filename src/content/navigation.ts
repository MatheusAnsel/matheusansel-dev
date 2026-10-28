// -------------------------------------------------------------------------
// NAVEGAÇÃO — Links do header e rodapé. A ordem aqui e a ordem das secoes na Home.
// -------------------------------------------------------------------------

export interface NavLink {
  name: string;
  href: string;
  /** Outras secoes que fazem parte deste item: o item fica ativo enquanto a pessoa esta nelas. */
  includes?: string[];
}

// Quatro itens, na ordem de leitura de quem avalia: o que foi feito, como e construido, quem sou, contato.
// Seguranca e Testes ficam dentro de "Como construo"; Experiencia dentro de "Sobre e trajetoria".
export const navLinks: NavLink[] = [
  { name: 'Início',            href: '#hero' },
  { name: 'Projetos',          href: '#projects' },
  { name: 'Como construo',     href: '#stack', includes: ['security', 'quality'] },
  { name: 'Sobre e trajetória', href: '#about', includes: ['experience'] },
  { name: 'Contato',           href: '#contact' },
];

/** Todos os ids de secao que o menu acompanha (o proprio item mais os incluidos). */
export const navSectionIds = navLinks.flatMap((l) => [l.href.slice(1), ...(l.includes ?? [])]);

/** Href do item de menu que deve aparecer ativo para a secao informada. */
export const navHrefFor = (sectionId: string): string | undefined =>
  navLinks.find((l) => l.href.slice(1) === sectionId || l.includes?.includes(sectionId))?.href;

// O botao do topo leva para a escolha entre os quatro curriculos.
export const headerCv = { label: 'Baixar CV', href: '#curriculos' };

export const footerText = {
  copyrightSuffix: 'Todos os direitos reservados.',
};
