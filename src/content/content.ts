// Textos visiveis das secoes e rotulos de botoes.

import { developerInfo } from './profile';
import { qualityStats } from './stack';

export const heroContent = {
  eyebrow: developerInfo.availability,
  ctas: {
    projects: { label: 'Explorar projetos', href: '#projects' },
    github: { label: 'Ver GitHub', href: developerInfo.socials.github },
    linkedin: { label: 'LinkedIn', href: developerInfo.socials.linkedin },
    // Leva para a escolha entre os curriculos, no contato.
    cv: { label: 'Ver currículos', href: '#curriculos' },
  },
  // Prova primeiro: o que ja esta em producao e o que ja esta verificavel nos repositorios.
  proof: [
    { label: 'Em produção', text: 'Sistema de gestão em uso numa oficina mecânica real, com mais de 20 veículos cadastrados', href: '#project-oficina' },
    { label: 'Testes', text: `Mais de ${qualityStats.totalFloor} testes automatizados nos projetos, rodando no CI a cada push`, href: '#project-syre' },
    { label: 'Segurança', text: 'Refresh token rotativo com detecção de reuso e isolamento entre usuários', href: '#project-itsm' },
    { label: 'Clientes', text: 'Sites e sistemas feitos para uma oficina, uma borracharia móvel e um criador de conteúdo', href: '#projects' },
  ],
};

export const projectsContent = {
  title: 'Projetos',
  description:
    'Três foram feitos para clientes de verdade: a oficina em Irajá, já em produção, e os sites de uma borracharia móvel e de um criador de conteúdo, prontos e aguardando entrega. Em cada projeto mostro a arquitetura, como protegi e como testei.',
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
    spec: {
      title: 'Ficha técnica',
      stack: 'Stack',
      tests: 'Testes',
      testsUnit: 'automatizados',
      code: 'Código',
      codePublic: 'Público no GitHub',
      codePrivate: 'Não público',
    },
  },
};

/** Projetos que nao estao entre os 4 em destaque: cartoes compactos, para a pagina nao ficar longa. */
export const compactProjectsContent = {
  title: 'Outros projetos',
  description: 'O projeto de dados, sites feitos para clientes e projetos em desenvolvimento.',
};

export const moreProjectsContent = {
  title: 'Outros repositórios públicos',
  description:
    'Laboratórios e projetos menores, com o código aberto para conferir.',
  demo: 'Ver publicado',
  repo: 'Ver código',
};

export const stackContent = {
  title: 'Do banco de dados à tela',
  description:
    'O que uso em cada camada, e em qual projeto cada tecnologia foi usada de verdade. Selecione uma para ver.',
  hint: 'Selecione uma tecnologia para ver onde foi usada.',
  usedIn: 'Usado em',
  connectsWith: 'Conecta com',
};

export const securityContent = {
  title: 'Segurança que dá para conferir',
  description: 'Cada proteção abaixo está no código de um projeto, não só no currículo.',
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
  title: 'Testes, porque bug em produção custa caro para o cliente',
  description: 'Número total somado nos projetos, conforme o README de cada repositório.',
  ciLabel: 'Pipeline de CI',
};

export const experienceContent = {
  title: 'Experiência',
  description: 'Comecei consertando computadores em 2019. Hoje construo os sistemas.',
  detailsTitle: 'Atuação e formação',
  certificationsTitle: 'Certificações e cursos',
};

export const aboutContent = {
  title: 'Sobre mim',
};

export const contactContent = {
  title: 'Contato',
  description:
    'Procuro vaga de Analista de Sistemas, Desenvolvedor Full Stack ou Back-end, no Rio de Janeiro ou remoto.',
  services: { text: 'Tem um negócio e precisa de site ou sistema?', link: 'Veja os serviços e preços' },
  buttons: {
    linkedin: { label: 'LinkedIn' },
    cv: { label: 'Baixar CV' },
  },
  cvs: {
    title: 'Currículos',
    description: 'Uma versão para cada vaga. Em PDF, com uma página.',
    download: 'Baixar PDF',
  },
};

/** Numero do WhatsApp so com digitos (formato do wa.me), tirado do telefone do perfil. */
export const whatsappNumber = developerInfo.phone.replace(/\D/g, '');

/** Link do WhatsApp com a mensagem ja escrita, pronta para a pessoa so apertar enviar. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

/** WhatsApp do contato da Home (recrutador). O orcamento de site/sistema fica em services.ts. */
export const whatsappContent = {
  // O botao do contato mostra o proprio numero.
  contactLabel: '(21) 98691-9858',
  message: 'Olá, Matheus! Vi seu portfólio e gostaria de conversar.',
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
  servicesLink: 'Serviços',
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
  theme: {
    /** Rotulos acessiveis do botao de tema: dizem para qual tema o clique leva. */
    toLight: 'Ativar o tema claro',
    toDark: 'Ativar o tema escuro',
  },
};
