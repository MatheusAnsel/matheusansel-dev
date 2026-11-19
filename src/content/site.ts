// Dados do <head> do site (metadados, Open Graph e JSON-LD), montados a partir de profile.ts e lang.ts
// para nao repetir cargo, e-mail e descricao em mais de um lugar.
import { developerInfo } from './profile';
import { siteMeta } from '@/lib/lang';

export const SITE_URL = 'https://matheusansel.com';

export const ogDescription =
  'Node.js, TypeScript, React e PostgreSQL. APIs REST, testes automatizados e CI/CD. Disponível para vagas de Analista de Sistemas, Full Stack ou Back-end.';

export const ogImage = `${SITE_URL}/og-image.png?v=6`;

export const ptDescription = siteMeta.pt.description;

/** Dados estruturados (schema.org Person). */
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: developerInfo.fullName,
  alternateName: developerInfo.name,
  jobTitle: developerInfo.role,
  image: `${SITE_URL}/about/matheus-ansel-1080.webp`,
  email: developerInfo.email,
  url: `${SITE_URL}/`,
  sameAs: [developerInfo.socials.github, developerInfo.socials.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNISUAM - Centro Universitário Augusto Motta' },
  knowsAbout: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'APIs REST', 'Segurança de aplicações', 'Testes automatizados'],
};

// Antes do primeiro desenho: os reveals so escondem conteudo com a classe .js, e a cortina de abertura
// roda uma vez por sessao e nunca com ?perf=lite. O HTML pre-renderizado ja traz todo o conteudo.
// O build (scripts/postbuild.ts) poe o hash deste script na CSP; nao precisa mexer la ao editar.
export const bootScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var l=/[?&]perf=lite/.test(location.search);if(!l&&!sessionStorage.getItem('intro-seen')){r.classList.add('intro');sessionStorage.setItem('intro-seen','1')}}catch(e){}})();`;

export const curtainWords = ['Node.js', 'TypeScript', 'React', 'PostgreSQL', developerInfo.name];
