// Textos visiveis das secoes e rotulos de botoes.

import { developerInfo } from './profile';
import { qualityStats } from './stack';

export const heroContent = {
  eyebrow: developerInfo.availability,
  ctas: {
    projects: { label: 'Explorar projetos', href: '#projects' },
    github: { label: 'Ver GitHub', href: developerInfo.socials.github },
    linkedin: { label: 'LinkedIn', href: developerInfo.socials.linkedin },
    // Leva para a escolha entre os quatro curriculos, no contato.
    cv: { label: 'Baixar CV', href: '#curriculos' },
  },
  // Prova primeiro: o que ja esta em producao e o que ja esta verificavel nos repositorios.
  proof: [
    { label: 'Em produção', text: 'Sistema de gestão em uso numa oficina mecânica real, com mais de 20 veículos cadastrados', href: '#project-oficina' },
    { label: 'Testes', text: `~${qualityStats.total} testes automatizados nos projetos, com CI`, href: '#quality' },
    { label: 'Segurança', text: 'Refresh token rotativo com detecção de reuso e isolamento entre usuários', href: '#security' },
    { label: 'Clientes', text: 'Sites e sistemas feitos para uma oficina, uma borracharia móvel e um criador de conteúdo', href: '#projects' },
  ],
};

export const projectsContent = {
  title: 'Projetos',
  description:
    'Cada projeto traz a arquitetura, a forma como é protegido e como é testado. O código fica no GitHub quando é público.',
  indexLabel: 'Ir para o projeto',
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
  title: 'Como construo',
  description:
    'As tecnologias que uso por camada, a segurança e os testes. Selecione uma tecnologia para ver em quais projetos foi usada.',
  hint: 'Selecione uma tecnologia para ver onde foi usada.',
  usedIn: 'Usado em',
  connectsWith: 'Conecta com',
};

export const securityContent = {
  title: 'Segurança na prática',
  description: 'Onde apliquei cada proteção nos meus projetos.',
  othersLabel: 'Nos outros projetos',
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
  description: 'Número total somado nos projetos, conforme o README de cada repositório.',
  ciLabel: 'Pipeline de CI',
};

export const experienceContent = {
  title: 'Experiência',
  description: 'Do suporte técnico ao desenvolvimento de sistemas completos.',
  detailsTitle: 'Atuação e formação',
  certificationsTitle: 'Certificações e cursos',
};

export const aboutContent = {
  title: 'Sobre mim',
};

export const contactContent = {
  title: 'Contato',
  description:
    'Aberto a oportunidades como Desenvolvedor Back-end ou Full Stack, Analista de Sistemas, Analista de Dados ou Suporte de TI.',
  buttons: {
    linkedin: { label: 'LinkedIn' },
    cv: { label: 'Baixar CV' },
  },
  cvs: {
    title: 'Currículos',
    description: 'Uma versão para cada tipo de vaga. Todas em PDF, com uma página.',
    download: 'Baixar PDF',
  },
};

/** Numero do WhatsApp so com digitos (formato do wa.me), tirado do telefone do perfil. */
export const whatsappNumber = developerInfo.phone.replace(/\D/g, '');

/** Link do WhatsApp com a mensagem ja escrita, pronta para a pessoa so apertar enviar. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Botao flutuante de orcamento: para quem tem uma ideia de site ou sistema. */
export const whatsappContent = {
  question: 'Tem uma ideia de site ou sistema?',
  cta: 'Peça um orçamento',
  // O botao do contato mostra o proprio numero.
  contactLabel: '(21) 98691-9858',
  ariaLabel: 'Pedir orçamento de site ou sistema pelo WhatsApp',
  message: 'Olá, Matheus! Vi seu portfólio e tenho uma ideia de site/sistema. Podemos conversar sobre um orçamento?',
};

/** Textos pequenos de interface (rotulos acessiveis, menu, 404, carregamento). */
export const uiText = {
  newTab: ' (abre em nova aba)',
  skipToContent: 'Pular para o conteúdo',
  loading: 'Carregando...',
  projectOf: (n: number, total: number) => `Projeto ${n} de ${total}`,
  usedIn: 'Usado em',
  heroProof: 'Resumo do que entrego',
  qualityHeadline: 'testes automatizados nos projetos',
  navMain: 'Principal',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  contactButton: 'Contato',
  email: 'E-mail',
  tags: { Segurança: 'Segurança', Dados: 'Dados', Testes: 'Testes', Infra: 'Infra', Produto: 'Produto' } as Record<string, string>,
  notFound: {
    title: 'Página não encontrada',
    text: 'O endereço não existe ou foi movido. Volte ao portfólio para ver os projetos.',
    back: 'Voltar ao início',
  },
  error: {
    title: 'Algo deu errado',
    text: 'Um erro inesperado impediu a página de carregar. Recarregue para tentar de novo.',
    back: 'Voltar ao início',
  },
  language: {
    /** Rotulo acessivel do botao: diz para onde ele leva. */
    switchTo: 'Mudar o site para inglês',
    group: 'Idioma do site',
  },
};
