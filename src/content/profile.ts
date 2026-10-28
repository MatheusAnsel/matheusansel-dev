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
  heroIntro: 'Construo sistemas web completos, com APIs seguras, testes automatizados e código em camadas.',
  location: 'Rio de Janeiro, RJ, Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Disponível para vagas de Desenvolvedor Back-end, Full Stack ou Analista de Sistemas',
  cvUrl: '/cv-matheus-ansel.pdf',
  cvEnUrl: '/cv-matheus-ansel-en.pdf',
  socials: {
    github: 'https://github.com/MatheusAnsel',
    githubUser: 'MatheusAnsel',
    linkedin: 'https://linkedin.com/in/matheusansel',
    portfolio: 'https://matheusansel-dev.vercel.app',
  },
};

// "Sobre mim" do README do perfil.
export const aboutBullets: string[] = [
  'Desenvolvedor full stack, do banco de dados à interface.',
  'Atuo como desenvolvedor desde 2024 e em suporte técnico de TI desde 2019, com atendimento a usuários e diagnóstico e conserto de computadores, notebooks, impressoras e periféricos.',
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
      'Três projetos entregues a clientes reais (oficina mecânica, barbearia e criador de conteúdo), como único responsável técnico',
      'Sistema da oficina vendido por contrato de R$ 2.000 e já com mais de 20 veículos cadastrados',
      'Infraestrutura no nome do cliente por cerca de US$ 14 por mês, contra US$ 45 da alternativa avaliada',
      'CI no GitHub Actions (tipos, lint, testes e build) em 4 projetos',
    ],
  },
  {
    title: 'Suporte técnico de TI (autônomo)',
    period: '2019 – atual',
    description: 'Atendimento a clientes residenciais e pequenos negócios.',
    items: [
      'Diagnóstico, montagem, formatação e conserto de computadores, notebooks e periféricos',
      'Suporte remoto via TeamViewer quando o problema é de software',
      'Manutenção preventiva e corretiva recorrente de impressoras e multifuncionais',
    ],
  },
  {
    title: 'Comércio digital (autônomo)',
    period: 'dez/2019 – atual',
    description: 'Vendas online de ponta a ponta.',
    items: ['Cadastro de produtos e controle de estoque', 'Atendimento ao cliente e envio'],
  },
  {
    title: 'Gestão de comunidade online (voluntário)',
    period: 'fev/2023 – dez/2024',
    description: 'Coordenação da equipe de moderação de uma comunidade com cerca de 230 membros ativos por dia.',
    items: [
      'Equipe cresceu de 8 para até 56 pessoas',
      'Cerca de 30 novos membros recrutados e treinados',
      '6 eventos de grande porte e dezenas de eventos menores',
      'Distribuição de tarefas, acompanhamento da equipe e mediação de conflitos',
    ],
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
  { title: 'Fundamentos de Programação com C# e .NET', issuer: 'Udemy', year: '2026' },
];
