// Textos visiveis das secoes e rotulos de botoes.

import { developerInfo } from './profile';
import { qualityStats } from './stack';

export const heroContent = {
  eyebrow: developerInfo.availability,
  ctas: {
    projects: { label: 'Explorar projetos', href: '#projects' },
    github: { label: 'Ver GitHub', href: developerInfo.socials.github },
    linkedin: { label: 'LinkedIn', href: developerInfo.socials.linkedin },
    cv: { label: 'Baixar CV', href: developerInfo.cvUrl },
  },
  proof: [
    { label: 'Back-end', text: 'APIs REST com JWT, rate limiting e camadas', href: '#stack' },
    { label: 'Banco de dados', text: 'PostgreSQL com triggers, migrations e RLS', href: '#stack' },
    { label: 'Segurança', text: 'Auditoria e correção de SQL Injection e IDOR', href: '#security' },
    { label: 'Testes', text: `${qualityStats.total} testes automatizados no Syre, com CI`, href: '#quality' },
  ],
  layersLabel: 'Camadas de um sistema completo: frontend, API, segurança, dados e infraestrutura',
};

export const projectsContent = {
  eyebrow: 'Projetos',
  title: 'Sistemas reais, com a engenharia à mostra.',
  description:
    'Cada projeto mostra a arquitetura por trás da tela: o que roda onde, como é protegido e como é testado. O código está no GitHub sempre que é público.',
  indexLabel: 'Ir para o projeto',
  syncedLabel: 'Descrições, tecnologias e links sincronizados com os READMEs do GitHub em',
  labels: {
    architecture: 'Arquitetura',
    engineering: 'Pontos de engenharia',
    repo: 'Ver código',
    demo: 'Ver publicado',
    privateCode: 'Código não público',
    before: 'Antes',
    after: 'Depois',
    findingsTitle: 'Achados e correções',
  },
};

export const moreProjectsContent = {
  eyebrow: 'Mais projetos',
  title: 'Outros repositórios públicos.',
  description:
    'Repositórios públicos novos entram aqui automaticamente, com descrição, tecnologias e links tirados do README. Os projetos acima são os que detalhei por completo.',
  demo: 'Ver publicado',
  repo: 'Ver código',
};

export const stackContent = {
  eyebrow: 'Stack',
  title: 'Como eu construo.',
  description:
    'Em vez de uma lista de logos, as camadas de um sistema e as conexões entre elas. Passe o mouse (ou toque) em uma tecnologia para ver onde ela foi usada e com o que se conecta.',
  hint: 'Selecione uma tecnologia para ver onde foi usada.',
  usedIn: 'Usado em',
  connectsWith: 'Conecta com',
};

export const securityContent = {
  eyebrow: 'Segurança',
  title: 'Camada de segurança.',
  description:
    'O caminho de uma requisição até o banco e onde cada proteção foi aplicada de verdade nos meus projetos. Não desenvolvo só telas.',
  telecallLink: { label: 'Ver a auditoria do Telecall', href: '#project-telecall' },
};

export const qualityContent = {
  eyebrow: 'Testes e qualidade',
  title: 'O que eu desenvolvo, eu testo.',
  description:
    'Os números abaixo vêm dos READMEs dos repositórios. Não uso porcentagem de cobertura como argumento.',
  ciLabel: 'Pipeline de CI',
};

export const experienceContent = {
  eyebrow: 'Experiência',
  title: 'Trajetória.',
  description: 'Do suporte técnico ao desenvolvimento de sistemas completos.',
  detailsTitle: 'Atuação e formação',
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

export const aboutContent = {
  eyebrow: 'Sobre',
  title: 'Aplicações web completas, do banco de dados à interface.',
  portraitAlt: 'Matheus Ansel em foto de formatura',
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
    cv: { label: 'Baixar CV' },
    copyEmail: { label: 'Copiar e-mail', copied: 'Copiado!' },
  },
};
