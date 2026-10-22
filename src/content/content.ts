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
    cvEn: { label: 'CV em inglês (PDF)', href: developerInfo.cvEnUrl },
  },
  // Prova primeiro: o que ja esta em producao e o que ja esta verificavel nos repositorios.
  proof: [
    { label: 'Em produção', text: 'Sistema de gestão e atendimento por WhatsApp numa oficina mecânica real', href: '#project-oficina' },
    { label: 'Testes', text: `${qualityStats.total} testes automatizados no Syre, com CI`, href: '#quality' },
    { label: 'Segurança', text: 'Refresh token rotativo com detecção de reuso e isolamento entre usuários', href: '#security' },
    { label: 'Back-end', text: 'APIs REST com JWT e rate limiting; PostgreSQL com migrations e RLS', href: '#stack' },
  ],
  layersLabel: 'Camadas de um sistema completo: frontend, API, segurança, dados e infraestrutura',
};

export const projectsContent = {
  title: 'Projetos',
  description:
    'Cada projeto traz a arquitetura, a forma como é protegido e como é testado. O código fica no GitHub quando é público.',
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
    details: 'Ver arquitetura e pontos de engenharia',
    detailsFindings: 'Ver achados e correções',
  },
};

export const moreProjectsContent = {
  title: 'Outros repositórios públicos',
  description:
    'Repositórios novos entram aqui sozinhos, com descrição e links tirados do README.',
  demo: 'Ver publicado',
  repo: 'Ver código',
};

export const stackContent = {
  title: 'Stack',
  description:
    'As tecnologias que uso, agrupadas por camada. Selecione uma para ver em quais projetos foi usada e com o que se conecta.',
  hint: 'Selecione uma tecnologia para ver onde foi usada.',
  usedIn: 'Usado em',
  connectsWith: 'Conecta com',
};

export const securityContent = {
  title: 'Segurança',
  description:
    'O caminho de uma requisição até o banco e onde apliquei cada proteção nos meus projetos.',
  caseStudy: {
    eyebrow: 'Caso real',
    title: 'Sessão e acesso no ITSM',
    intro: 'Como o ITSM protege a sessão e separa o que cada perfil pode ver:',
    items: [
      'Token de acesso de 15 minutos mantido só em memória',
      'Refresh token rotativo em cookie httpOnly e SameSite=Strict, restrito a /api/auth',
      'Refresh guardado como hash; reusar um token já usado derruba todas as sessões do usuário',
      'Solicitante só vê os próprios chamados, e a API responde 404, não 403, para os de outras pessoas',
      'Anexos validados pelos bytes do arquivo e baixados só por rota autenticada',
    ],
    link: { label: 'Ver o ITSM', href: '#project-itsm' },
  },
};

export const qualityContent = {
  title: 'Testes',
  description: 'Os números abaixo vêm dos READMEs dos repositórios.',
  ciLabel: 'Pipeline de CI',
};

export const experienceContent = {
  title: 'Experiência',
  description: 'Do suporte técnico ao desenvolvimento de sistemas completos.',
  detailsTitle: 'Atuação e formação',
  certificationsTitle: 'Cursos complementares',
};

export const githubContent = {
  title: 'GitHub',
  description: 'Repositórios públicos e atividade recente do meu perfil.',
  topLanguagesLabel: 'Linguagens mais utilizadas',
  recentLabel: 'Atualizados recentemente',
  emptyState: 'Não foi possível carregar os repositórios agora. Veja o perfil no GitHub.',
  noDescription: 'Sem descrição.',
  profileButton: { label: 'Ver perfil completo no GitHub' },
};

export const aboutContent = {
  title: 'Sobre mim',
};

export const contactContent = {
  title: 'Contato',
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
    cvEn: { label: 'CV em inglês' },
    copyEmail: { label: 'Copiar e-mail', copied: 'Copiado!' },
  },
};
