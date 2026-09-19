// -------------------------------------------------------------------------
// NAVEGAÇÃO — Links do header e rodapé.
// -------------------------------------------------------------------------

import { developerInfo } from './profile';

export interface NavLink { name: string; href: string; }

export const navLinks: NavLink[] = [
  { name: 'Sobre',       href: '#about' },
  { name: 'Projetos',    href: '#projects' },
  { name: 'Skills',      href: '#skills' },
  { name: 'Experiência', href: '#experience' },
  { name: 'GitHub',      href: '#repos' },
  { name: 'Contato',     href: '#contact' },
];

export const headerCv = { label: 'Baixar CV', href: developerInfo.cvUrl };

export const footerText = {
  copyrightSuffix: 'Todos os direitos reservados.',
};
