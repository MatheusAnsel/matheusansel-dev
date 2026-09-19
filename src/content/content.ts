// Textos visiveis das secoes e rotulos de botoes.

import { developerInfo } from './profile';

export const heroContent = {
  eyebrow: developerInfo.availability,
  ctas: {
    projects: { label: 'Ver projetos', href: '#projects' },
    github: { label: 'GitHub', href: developerInfo.socials.github },
    linkedin: { label: 'LinkedIn', href: developerInfo.socials.linkedin },
    cv: { label: 'Baixar CV', href: developerInfo.cvUrl },
  },
};

export const aboutContent = {
  eyebrow: 'Sobre',
  title: 'Aplicações web completas, do banco de dados à interface.',
};

export const projectsContent = {
  eyebrow: 'Projetos',
  title: 'Projetos.',
  description: 'Sistemas e sites que construí, com o código no GitHub e o link publicado sempre que existe.',
  featuredLabel: 'Destaque',
  otherTitle: 'Outros projetos',
  labels: {
    features: 'O que tem',
    stack: 'Stack',
    architecture: 'Arquitetura',
    challenges: 'Desafio',
    repo: 'Ver código',
    demo: 'Ver publicado',
  },
};

export const skillsContent = {
  eyebrow: 'Skills',
  title: 'Stack técnica.',
  description: 'Ferramentas que uso nos projetos acima. O que ainda estou estudando aparece separado.',
};

export const experienceContent = {
  eyebrow: 'Experiência',
  title: 'Experiência e formação.',
  description: 'Atuação autônoma em desenvolvimento e suporte de TI, e formação em Análise e Desenvolvimento de Sistemas.',
  educationLabel: 'Formação',
  certificationsTitle: 'Certificações e reconhecimento',
};

export const githubContent = {
  eyebrow: 'GitHub',
  title: 'Atividade no GitHub.',
  description: 'Repositórios públicos e atividade recente, carregados direto do meu perfil.',
  topLanguagesLabel: 'Linguagens mais utilizadas',
  recentLabel: 'Atualizados recentemente',
  emptyState: 'Não foi possível carregar os repositórios agora. Veja o perfil no GitHub.',
  noDescription: 'Sem descrição.',
  profileButton: { label: 'Ver perfil completo no GitHub' },
};

export const contactContent = {
  eyebrow: 'Contato',
  titlePrefix: 'Vamos ',
  titleHighlight: 'conversar',
  titleSuffix: '.',
  description: 'Aberto a oportunidades como Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior.',
  form: {
    name: 'Seu nome',
    email: 'Seu e-mail',
    message: 'Sua mensagem',
    submit: 'Enviar mensagem',
    subject: 'Contato via portfólio',
  },
  buttons: {
    linkedin: { label: 'LinkedIn' },
    github: { label: 'GitHub' },
    copyEmail: { label: 'Copiar e-mail', copied: 'Copiado!' },
  },
};
