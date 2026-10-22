// Fonte do conteudo: README do perfil no GitHub (MatheusAnsel/MatheusAnsel), os READMEs dos
// repositorios dos projetos e o perfil do LinkedIn. Se algo mudar la, atualize aqui.
// Regra do projeto: nada de metrica, tecnologia ou experiencia que nao exista nessas fontes.

export const developerInfo = {
  name: 'Matheus Ansel',
  fullName: 'Matheus de Almeida Ansel',
  firstName: 'Matheus',
  lastName: 'Ansel',
  role: 'Desenvolvedor Backend e Full Stack Júnior',
  stackLine: ['Node.js', 'TypeScript', 'React', 'PostgreSQL'],
  heroIntro: 'Construo sistemas web completos, com APIs seguras, testes automatizados e código em camadas.',
  location: 'Rio de Janeiro, RJ, Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Disponível para vagas de Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior',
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
  'Reconhecido como Galactic Problem Solver no NASA International Space Apps Challenge 2024.',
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
    description: 'Sites e sistemas web sob demanda, do banco de dados ao deploy.',
    items: [
      'Entregas para um criador de conteúdo, uma oficina mecânica e uma barbearia',
      'Front-end, back-end, modelagem de dados e deploy na Vercel, Render e Supabase',
      'Levantamento de requisitos direto com o cliente',
    ],
  },
  {
    title: 'Suporte técnico de TI (autônomo)',
    period: '2019 – atual',
    description: 'Atendimento prático de manutenção e diagnóstico.',
    items: ['Atendimento a usuários', 'Diagnóstico e conserto de computadores, notebooks, impressoras e periféricos'],
  },
  {
    title: 'Comércio digital (autônomo)',
    period: 'dez/2019 – atual',
    description: 'Operação de comércio digital, com gestão de comunidade online como voluntário (fev/2023 – dez/2024).',
    items: ['Atendimento ao cliente', 'Controle de estoque e vendas online', 'Moderação e organização de conteúdo'],
  },
];

export const education = {
  title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
  institution: 'UNISUAM - Centro Universitário Augusto Motta',
  period: 'jun/2022 – dez/2024',
};

export interface TimelineStep {
  year: string;
  title: string;
  text: string;
}

/** Trajetoria resumida (a lista completa de experiencias fica em `experience`). */
export const timeline: TimelineStep[] = [
  { year: '2019', title: 'Suporte técnico de TI', text: 'Manutenção, montagem e diagnóstico de hardware e software. Início do comércio digital autônomo.' },
  { year: '2022–2024', title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', text: 'UNISUAM. Em 2024, Galactic Problem Solver no NASA International Space Apps Challenge.' },
  { year: '2024+', title: 'Desenvolvimento web autônomo', text: 'Sistemas completos para clientes reais: oficina mecânica, barbearia e criador de conteúdo, além de projetos próprios como o Syre, o ITSM e o brasil-econ-dashboard.' },
  { year: '2026', title: 'Busca pela primeira posição formal', text: 'Foco em Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior.' },
];

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export const certifications: Certification[] = [
  { title: 'Galactic Problem Solver', issuer: 'NASA International Space Apps Challenge', year: '2024' },
  { title: 'Fundamentos de Programação com C# e .NET', issuer: 'Udemy', year: '2026' },
];
