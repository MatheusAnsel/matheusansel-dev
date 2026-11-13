// Fonte do conteudo: README do perfil no GitHub (MatheusAnsel/MatheusAnsel), os READMEs dos
// repositorios dos projetos e o perfil do LinkedIn. Se algo mudar la, atualize aqui.
// Regra do projeto: nada de metrica, tecnologia ou experiencia que nao exista nessas fontes.

export const developerInfo = {
  name: 'Matheus Ansel',
  fullName: 'Matheus de Almeida Ansel',
  firstName: 'Matheus',
  lastName: 'Ansel',
  role: 'Desenvolvedor Backend e Full Stack',
  stackLine: ['Node.js', 'TypeScript', 'React', 'PostgreSQL'],
  heroIntro:
    'Construo sistemas web do banco de dados à interface. Um deles está em produção numa oficina mecânica do Rio, e os projetos públicos têm testes, CI e deploy que você pode conferir no GitHub.',
  location: 'Rio de Janeiro, RJ, Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Disponível para vagas de Back-end, Full Stack ou Analista de Sistemas, e para projetos de site e sistema.',
  /** CV padrao (desenvolvedor). Os quatro por tipo de vaga ficam em cvOptions; em ingles, cvOptionsEn. */
  cvUrl: '/cv-matheus-ansel-desenvolvedor.pdf',
  socials: {
    github: 'https://github.com/MatheusAnsel',
    githubUser: 'MatheusAnsel',
    linkedin: 'https://linkedin.com/in/matheusansel',
    portfolio: 'https://matheusansel.pages.dev',
  },
};

// "Sobre mim" do README do perfil.
export const aboutBullets: string[] = [
  'Desenvolvedor full stack, do banco de dados à interface.',
  'Atuo como desenvolvedor desde 2024 e em suporte técnico de TI desde 2019, atendendo pessoas presencialmente e por acesso remoto em formatação, montagem, troca de peças, remoção de vírus e lentidão de computadores e notebooks.',
  'Também trabalho com dados: SQL, Python com pandas, Excel avançado com tabelas dinâmicas e Power Query, e Power BI, aplicados no brasil-econ-dashboard.',
  'Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNISUAM (2022 a 2024). Inglês técnico intermediário.',
];

/** Como trabalho: so o que os READMEs dos projetos comprovam, mais a posicao sobre IA. */
export const workStyle = {
  title: 'Como eu trabalho',
  items: [
    'Parto do problema real do cliente: levantamento de requisitos antes de escolher tecnologia.',
    'Documento decisões técnicas e débitos conhecidos no README, em vez de esconder o que ficou pendente.',
    'Quando encontro um bug, ele vira teste de regressão e entra no histórico do projeto.',
  ],
  ai:
    'Uso IA como ferramenta de desenvolvimento. As decisões de arquitetura e segurança, os testes, a implementação e o debugging são meus.',
};

export interface Experience {
  title: string;
  period: string;
  description: string;
  items: string[];
}

export const experience: Experience[] = [
  {
    title: 'Desenvolvedor Full Stack (autônomo)',
    period: 'jan/2024 – atual',
    description: 'Sites e sistemas web sob demanda, do levantamento de requisitos ao deploy.',
    items: [
      'Sistema de uma oficina mecânica feito sozinho, do levantamento com o dono ao deploy: a oficina não aparecia nas pesquisas e não sabia de quem era cada carro nem qual era o problema dele',
      'Gestão de clientes, veículos e ordens de serviço vendida por contrato e em uso, com mais de 20 veículos cadastrados',
      'Perfil da oficina no Google atualizado e ligado a um site com domínio próprio e SEO local',
      'Infraestrutura escolhida pelo custo do cliente e registrada no nome dele',
      'Site de uma borracharia móvel com três bases: um só site para as três fichas do Google, com as avaliações reais atualizadas todo dia',
      'Site de um streamer, feito em dupla, com todo o conteúdo editável em arquivos de configuração',
    ],
  },
  {
    title: 'Suporte técnico de TI (autônomo)',
    period: 'dez/2019 – atual',
    description: 'Atendimento a pessoas físicas, presencial e remoto.',
    items: [
      'Diagnóstico, formatação e instalação de sistemas em computadores e notebooks',
      'Montagem, troca de peças, remoção de vírus e correção de lentidão',
      'Suporte remoto via TeamViewer quando o problema é de software',
    ],
  },
  {
    title: 'Gestão de comunidade online (voluntário)',
    period: 'fev/2023 – dez/2024',
    description: 'Liderança da equipe de gestão de uma comunidade com cerca de 230 membros ativos por dia.',
    items: [
      'Equipe cresceu de 8 para até 56 pessoas',
      'Cerca de 30 integrantes recrutados, selecionados e treinados',
      'Cerca de 6 eventos de grande porte e vários menores',
    ],
  },
];

export interface CvOption {
  id: string;
  label: string;
  description: string;
  href: string;
}

/** Os quatro curriculos por tipo de vaga (gerados por scripts/cv/build_cvs.py). */
export const cvOptions: CvOption[] = [
  {
    id: 'desenvolvedor',
    label: 'Desenvolvedor Back-end / Full Stack',
    description: 'Oficina em produção, Syre, ITSM e o dashboard, com stack e testes.',
    href: '/cv-matheus-ansel-desenvolvedor.pdf',
  },
  {
    id: 'analista-sistemas',
    label: 'Analista de Sistemas',
    description: 'Requisitos, regras de negócio e casos de uso, com o ITSM em destaque.',
    href: '/cv-matheus-ansel-analista-sistemas.pdf',
  },
  {
    id: 'analista-dados',
    label: 'Analista de Dados',
    description: 'SQL, Python, Power BI e Excel, com o projeto de dados do Banco Central em destaque.',
    href: '/cv-matheus-ansel-analista-dados.pdf',
  },
  {
    id: 'suporte-ti',
    label: 'Suporte de TI / Help Desk',
    description: 'Atendimento presencial e remoto desde 2019 e o service desk que construí.',
    href: '/cv-matheus-ansel-suporte-ti.pdf',
  },
];

export const education = {
  title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
  institution: 'UNISUAM - Centro Universitário Augusto Motta',
  period: 'jun/2022 – dez/2024',
};

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export const certifications: Certification[] = [
  { title: 'Fundamentos da Análise de Dados', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'Data Science Essentials with Python (em andamento)', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'Conceitos Básicos de Redes', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'AWS Cloud Practitioner Essentials (curso)', issuer: 'Amazon Web Services', year: '2026' },
  { title: 'Certificação do Google Analytics', issuer: 'Google', year: '2026' },
  { title: 'AI Foundations e Applied AI Foundations', issuer: 'OpenAI', year: '2026' },
  { title: 'AI Fluency: Framework and Foundations e Introduction to Claude Cowork', issuer: 'Anthropic', year: '2026' },
  { title: 'Introdução à Plataforma Java', issuer: 'DIO', year: '2026' },
  { title: 'Fundamentos de Programação com C# e .NET', issuer: 'Udemy', year: '2026' },
];
