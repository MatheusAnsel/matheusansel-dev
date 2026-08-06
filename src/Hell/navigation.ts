// -------------------------------------------------------------------------
// NAVEGAÇÃO — Links do header e rodapé.
// -------------------------------------------------------------------------

export interface NavLink { name: string; href: string; }

export const navLinks: NavLink[] = [
  { name: 'Sobre',       href: '#about' },
  { name: 'Skills',      href: '#skills' },
  { name: 'Projetos',    href: '#featured' },
  { name: 'Experiência', href: '#experience' },
  { name: 'GitHub',      href: '#repos' },
  { name: 'Contato',     href: '#contact' },
];

export const headerCv = { label: 'Baixar CV', href: '/cv-matheus-ansel.pdf' };

export const footerText = {
  copyrightSuffix: 'Todos os direitos reservados.',
};
