// -------------------------------------------------------------------------
// NAVEGAÇÃO — Links do header e rodapé. A ordem aqui e a ordem das secoes na Home.
// -------------------------------------------------------------------------

import { developerInfo } from './profile';

export interface NavLink { name: string; href: string; }

export const navLinks: NavLink[] = [
  { name: 'Início',      href: '#hero' },
  { name: 'Projetos',    href: '#projects' },
  { name: 'Stack',       href: '#stack' },
  { name: 'Experiência', href: '#experience' },
  { name: 'Sobre',       href: '#about' },
  { name: 'Contato',     href: '#contact' },
];

export const headerCv = { label: 'Baixar CV', href: developerInfo.cvUrl };

export const footerText = {
  copyrightSuffix: 'Todos os direitos reservados.',
};
