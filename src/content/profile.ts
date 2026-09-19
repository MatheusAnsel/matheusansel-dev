import {
  Award, BookOpen, Briefcase, Code2, Database, FlaskConical, Globe, GraduationCap,
  Network, Server, ShieldCheck, Store, Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import barbioPreview from '@/assets/barbio-preview.jpg';

// Fonte do conteudo: README do perfil no GitHub (MatheusAnsel/MatheusAnsel), os READMEs
// dos repositorios publicos e o perfil do LinkedIn. Se algo mudar la, atualize aqui.

export const developerInfo = {
  name: 'Matheus Ansel',
  fullName: 'Matheus de Almeida Ansel',
  firstName: 'Matheus',
  lastName: 'Ansel',
  role: 'Desenvolvedor Full Stack Júnior · Node.js · TypeScript · React · PostgreSQL',
  heroIntro:
    'Desenvolvo aplicações web completas, do banco de dados à interface, com APIs REST autenticadas e código organizado em camadas. Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNISUAM, atuo de forma autônoma desde 2024.',
  location: 'Rio de Janeiro, RJ — Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Busco minha primeira posição formal como Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior',
  cvUrl: '/cv-matheus-ansel.pdf',
  socials: {
    github: 'https://github.com/MatheusAnsel',
    githubUser: 'MatheusAnsel',
    linkedin: 'https://linkedin.com/in/matheusansel',
    portfolio: 'https://matheusansel-dev.vercel.app',
  },
};

export interface AboutItem {
  icon: LucideIcon;
  text: string;
}

export const aboutBullets: AboutItem[] = [
  { icon: Code2, text: 'Desenvolvo aplicações web completas, do banco de dados à interface, com APIs REST autenticadas e código organizado em camadas.' },
  { icon: Briefcase, text: 'Atuo de forma autônoma como desenvolvedor desde 2024 e presto suporte técnico de TI desde 2019.' },
  { icon: ShieldCheck, text: 'Reviso segurança de aplicações na prática: no projeto Telecall corrigi SQL Injection, senhas em texto puro, IDOR e falhas de sessão.' },
  { icon: Award, text: 'Galactic Problem Solver no NASA International Space Apps Challenge 2024.' },
  { icon: GraduationCap, text: 'Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNISUAM (2022 a 2024). Inglês avançado.' },
];

export interface Skill {
  name: string;
  icon: LucideIcon;
  items: string[];
}

export const skills: Skill[] = [
  { name: 'Back-end', icon: Server, items: ['Node.js', 'Express', 'APIs REST', 'JWT', 'Prisma', 'Zod', 'Clean Architecture', 'Repository Pattern'] },
  { name: 'Front-end', icon: Globe, items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { name: 'Banco de dados', icon: Database, items: ['PostgreSQL', 'MySQL', 'Modelagem relacional', 'Triggers', 'Migrações'] },
  { name: 'Infraestrutura', icon: Network, items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Linux', 'Vercel', 'Railway', 'AWS (fundamentos)'] },
  { name: 'Segurança', icon: ShieldCheck, items: ['bcrypt', 'Rate limiting', 'Helmet', 'CORS', 'SQL Injection', 'IDOR'] },
  { name: 'Testes e CI', icon: FlaskConical, items: ['Vitest', 'Supertest', 'GitHub Actions'] },
  { name: 'Em estudo', icon: BookOpen, items: ['NestJS', 'Swagger/OpenAPI', 'Redis', 'RabbitMQ'] },
];

export interface Project {
  title: string;
  description: string;
  image?: string;
  features: string[];
  stack: string[];
  architecture?: string;
  challenges?: string;
  highlights?: { value: string; label: string }[];
  repo?: string;
  demo?: string;
}

export const featuredProject: Project = {
  title: 'Syre — Sistema de controle financeiro',
  description:
    'Sistema full stack que cobre clientes, fornecedores, produtos e estoque, vendas e contas a receber, com API REST própria e autenticação JWT. Nasceu como estudo de caso real, construído para chegar à produção e não só rodar localmente.',
  features: [
    'Sete módulos integrados, com dashboard de vendas e ranking de produtos',
    'Triggers no banco mantêm estoque e datas sempre consistentes',
    'JWT em toda a API, rate limiting, Helmet e CORS restrito à origem do frontend',
    'Total da venda calculado no servidor; venda sem estoque e recebimento acima do saldo são recusados',
  ],
  stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'GitHub Actions'],
  architecture:
    'Frontend React + TypeScript consumindo uma API Node.js/Express com PostgreSQL. As regras críticas de estoque e datas ficam no banco, via triggers. Frontend na Vercel, API e banco na Railway.',
  challenges:
    'Ir além do CRUD: garantir consistência de estoque e valores no servidor e proteger a API contra força bruta e enumeração de usuários, com respostas idênticas para usuário inexistente e senha errada.',
  highlights: [
    { value: '7', label: 'módulos integrados' },
    { value: '190+', label: 'testes automatizados' },
    { value: 'CI', label: 'GitHub Actions' },
    { value: 'JWT', label: 'em toda a API' },
  ],
  repo: 'https://github.com/MatheusAnsel/syre',
};

export const projects: Project[] = [
  {
    title: 'Sistema digital para oficina mecânica',
    description:
      'Site da oficina e atendimento automático pelo WhatsApp Business: o bot coleta nome, veículo, ano, serviço e foto do problema e entrega o pedido organizado para a oficina.',
    features: [
      'Webhook do WhatsApp com assinatura validada e sem resposta duplicada',
      'Fluxo de perguntas como função pura, com testes automatizados',
      'Painel de pedidos protegido por senha',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'WhatsApp Cloud API'],
    repo: 'https://github.com/MatheusAnsel/Sistema-para-oficina',
    demo: 'https://parada799.vercel.app',
  },
  {
    title: 'Plataforma de agendamento para barbearias',
    description:
      'Monorepo com frontend Next.js e API REST em camadas para gestão e agendamento de serviços de uma barbearia. Código não público.',
    image: barbioPreview,
    features: ['Agendamento online com autenticação JWT', 'API em camadas com Prisma e PostgreSQL', 'SEO técnico com JSON-LD'],
    stack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
  },
  {
    title: 'JotaJogaDBD — Site de criador de conteúdo',
    description:
      'Site institucional entregue a um streamer de Dead by Daylight, desenvolvido em colaboração com Marina Barbs. Todo o conteúdo editável fica isolado em arquivos de configuração, para o cliente atualizar links e imagens sem depender de programador.',
    features: ['Next.js 15 com App Router', 'Conteúdo editável centralizado em /config', 'Animações com Framer Motion'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    repo: 'https://github.com/MatheusAnsel/streamer-landing-page',
    demo: 'https://streamer-landing-page-sigma.vercel.app',
  },
  {
    title: 'EcanBuy — Marketplace',
    description:
      'Estudo prático de e-commerce: catálogo, página de produto por rota dinâmica e carrinho com gerenciamento de estado.',
    features: ['Rota dinâmica /produto/[id]', 'Carrinho com seleção de tamanho e quantidade', 'Cupom de desconto com validação'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/MatheusAnsel/Ecanbuy',
    demo: 'https://ecan-buy.vercel.app',
  },
  {
    title: 'Telecall — Auditoria de segurança',
    description:
      'Projeto acadêmico em PHP e MySQL, revisado individualmente depois da entrega, com auditoria e correção completa de segurança.',
    features: [
      'Queries preparadas contra SQL Injection',
      'Senhas em texto puro substituídas por hash (bcrypt)',
      'Correção de IDOR e de falhas de sessão',
    ],
    stack: ['PHP', 'MySQL', 'bcrypt'],
    repo: 'https://github.com/MatheusAnsel/ConnectCall',
  },
];

export interface Experience {
  title: string;
  period: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export const experience: Experience[] = [
  {
    title: 'Desenvolvedor Full Stack — Autônomo',
    period: 'jan/2024 – atual',
    description: 'Sites e sistemas web sob demanda, do banco de dados ao deploy.',
    items: [
      'Entregas para um criador de conteúdo, uma oficina mecânica e uma barbearia',
      'Front-end, back-end, modelagem de dados e deploy na Vercel e na Railway',
      'Levantamento de requisitos direto com o cliente',
    ],
    icon: Briefcase,
  },
  {
    title: 'Suporte técnico de TI — Autônomo',
    period: '2019 – atual',
    description: 'Atendimento prático de manutenção e diagnóstico.',
    items: ['Manutenção, montagem e diagnóstico de hardware e software', 'Instalação e configuração de equipamentos'],
    icon: Wrench,
  },
  {
    title: 'Comércio digital — Autônomo',
    period: 'dez/2019 – atual',
    description: 'Operação de comércio digital, com gestão de comunidade online como voluntário (fev/2023 – dez/2024).',
    items: ['Atendimento ao cliente', 'Controle de estoque e vendas online', 'Moderação e organização de conteúdo'],
    icon: Store,
  },
];

export const education = {
  title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
  institution: 'UNISUAM — Centro Universitário Augusto Motta',
  period: 'jun/2022 – dez/2024',
  icon: GraduationCap,
};

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export const certifications: Certification[] = [
  { title: 'Galactic Problem Solver', issuer: 'NASA International Space Apps Challenge', year: '2024' },
  { title: 'Fundamentos de Programação com C# e .NET', issuer: 'Udemy', year: '2026' },
  { title: 'Desenvolvimento de Software para Internet (Back-end e Front-end)', issuer: 'UNISUAM' },
  { title: 'Infraestrutura e Arquiteturas para Suporte às Aplicações', issuer: 'UNISUAM' },
  { title: 'Desenvolvimento de Aplicativos Mobile', issuer: 'UNISUAM' },
  { title: 'Gerência de Projetos de Software', issuer: 'UNISUAM' },
];
