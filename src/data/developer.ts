import {
  Database, Globe, Server, Wrench, Network, ShieldCheck,
  GraduationCap, Code2, Rocket, BookOpen, Terminal, Boxes, Briefcase, Store,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import barbioPreview from '@/assets/barbio-preview.jpg';

export const developerInfo = {
  name: 'Matheus Ansel',
  fullName: 'Matheus de Almeida Ansel',
  firstName: 'Matheus',
  lastName: 'Ansel',
  role: 'Desenvolvedor Full Stack · Node.js · React · Next.js · TypeScript · PostgreSQL',
  tagline: 'Sistemas completos de ponta a ponta: banco de dados, API e interface.',
  heroIntro:
    'Desenvolvedor full stack com experiência prática entregando sistemas completos de ponta a ponta — banco de dados, API e interface — para clientes reais em serviços, finanças e telecomunicações. Atuação autônoma desde 2024, com APIs REST seguras, dashboards financeiros e auditoria de vulnerabilidades críticas.',
  location: 'Rio de Janeiro, RJ — Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Buscando posição júnior em Backend Node.js ou Full Stack',
  cvUrl: '/cv-matheus-ansel.pdf',
  socials: {
    github: 'https://github.com/MatheusAnsel',
    githubUser: 'MatheusAnsel',
    linkedin: 'https://linkedin.com/in/matheusansel',
    portfolio: 'https://matheusansel-dev.vercel.app',
  },
};

export const aboutBullets = [
  { icon: Briefcase, text: 'Atuação como desenvolvedor full stack autônomo desde jan/2024, entregando sistemas em produção para clientes reais.' },
  { icon: Code2, text: 'Stack principal: Node.js, Express, PostgreSQL, Prisma, React, Next.js e TypeScript.' },
  { icon: ShieldCheck, text: 'Segurança aplicada: correção de SQL Injection, IDOR, hashing com bcrypt e gestão de sessão.' },
  { icon: GraduationCap, text: 'Formado em Análise e Desenvolvimento de Sistemas — UNISUAM (jun/2022 – dez/2024).' },
];

export interface Skill {
  name: string;
  icon: LucideIcon;
  items: string[];
}

export const skills: Skill[] = [
  { name: 'Front-end',        icon: Globe,       items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { name: 'Back-end',         icon: Server,      items: ['Node.js', 'Express', 'Prisma', 'JWT', 'Zod'] },
  { name: 'Banco de Dados',   icon: Database,    items: ['PostgreSQL', 'MySQL'] },
  { name: 'Segurança',        icon: ShieldCheck, items: ['SQL Injection', 'bcrypt', 'IDOR', 'Sessões'] },
  { name: 'DevOps & Infra',   icon: Network,     items: ['Docker', 'Docker Compose', 'Vercel', 'Railway', 'AWS'] },
  { name: 'Outros',           icon: Wrench,      items: ['Git', 'GitHub', 'Clean Architecture', 'Repository Pattern', 'Monorepo'] },
];

export interface Project {
  title: string;
  description: string;
  image?: string;
  features: string[];
  stack: string[];
  architecture?: string;
  challenges?: string;
  repo?: string;
  demo?: string;
  featured?: boolean;
}

export const featuredProject: Project = {
  title: 'Barbearia do Barbio — Plataforma de agendamento',
  description:
    'Monorepo full stack para agendamento de serviços, com frontend em Next.js 14 (App Router) e API REST em Node.js/Express com PostgreSQL e Prisma.',
  image: barbioPreview,
  features: [
    'Agendamento online com autenticação JWT',
    'Frontend Next.js 14 (App Router) com Tailwind e Framer Motion',
    'API REST em camadas com Prisma e PostgreSQL',
    'SEO técnico com JSON-LD',
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
  architecture:
    'Monorepo com frontend Next.js 14 e API Express organizada em camadas (Clean Architecture / Repository Pattern), orquestração de serviços via Docker Compose.',
  challenges:
    'Estruturar o monorepo mantendo separação clara de responsabilidades, implementar autenticação JWT segura e garantir SEO técnico consistente com renderização no App Router.',
  repo: 'https://github.com/MatheusAnsel',
  demo: undefined,
  featured: true,
};

export const projects: Project[] = [
  {
    title: 'Syre — Sistema de controle financeiro',
    description:
      'Sistema de gestão com 7 módulos (clientes, fornecedores, produtos, estoque, vendas, dashboard e contas a receber) e dashboard analítico.',
    features: ['7 módulos de gestão integrados', 'Dashboard analítico com Recharts', 'Deploy em Vercel + Railway'],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    architecture: 'Frontend React + TypeScript consumindo API Node.js com PostgreSQL. Deploy do frontend na Vercel e backend/BD na Railway.',
    repo: 'https://github.com/MatheusAnsel/syre',
  },
  {
    title: 'Auditoria e remediação de segurança — Telecom',
    description:
      'Auditoria completa de sistema PHP/MySQL do setor de telecomunicações, com correção de vulnerabilidades críticas.',
    features: [
      'Eliminação de SQL Injection com queries preparadas',
      'Substituição de senhas em texto puro por hashing (bcrypt)',
      'Correção de IDOR e falhas de gerenciamento de sessão',
    ],
    stack: ['PHP', 'MySQL', 'bcrypt'],
    repo: 'https://github.com/MatheusAnsel/ConnectCall',
  },
  {
    title: 'Site institucional — Criador de conteúdo',
    description:
      'Site institucional em Next.js 15 para criador de conteúdo digital com mais de 3 mil seguidores, com gestão de conteúdo centralizada.',
    features: ['Next.js 15', 'Gestão de conteúdo centralizada', 'Otimização de performance'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/MatheusAnsel/streamer-landing-page',
  },
];

export interface PracticalArea {
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export const practicalExperience: PracticalArea[] = [
  {
    title: 'Desenvolvimento Full Stack — Autônomo',
    icon: Briefcase,
    description: 'jan/2024 – atual · Sistemas sob demanda para clientes reais, do banco de dados ao deploy em produção.',
    items: ['Front-end, back-end e modelagem de dados', 'Deploy em produção (Vercel/Railway)', 'Levantamento de requisitos com clientes'],
  },
  {
    title: 'APIs REST & Back-end',
    icon: Server,
    description: 'Serviços em Node.js com autenticação, validação e persistência.',
    items: ['Node.js / Express', 'Prisma + PostgreSQL', 'Autenticação JWT', 'Validação com Zod'],
  },
  {
    title: 'Aplicações Web',
    icon: Globe,
    description: 'Interfaces modernas e responsivas em React e Next.js.',
    items: ['Next.js 14/15 (App Router)', 'React + TypeScript', 'Tailwind CSS & Framer Motion', 'SEO técnico com JSON-LD'],
  },
  {
    title: 'Segurança de Aplicações',
    icon: ShieldCheck,
    description: 'Auditoria e remediação de vulnerabilidades em sistemas em produção.',
    items: ['SQL Injection e queries preparadas', 'Hashing de senhas (bcrypt)', 'IDOR e gerenciamento de sessão', 'Correção de vulnerabilidades em dependências'],
  },
  {
    title: 'DevOps & Infra',
    icon: Boxes,
    description: 'Containerização e deploy de aplicações completas.',
    items: ['Docker & Docker Compose', 'Deploy em Vercel e Railway', 'Fundamentos de AWS', 'Git & GitHub'],
  },
  {
    title: 'Comércio Digital & Comunidade',
    icon: Store,
    description: 'dez/2019 – atual · Operação de comércio digital e gestão de comunidade online (fev/2023 – dez/2024).',
    items: ['Atendimento ao cliente', 'Controle de estoque e vendas online', 'Moderação e organização de conteúdo'],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export const certifications: Certification[] = [
  { title: 'Fundamentos de Programação com C# e .NET', issuer: 'Udemy', year: '2026' },
  { title: 'Infraestrutura e Arquiteturas para Suporte às Aplicações', issuer: 'UNISUAM' },
  { title: 'Desenvolvimento de Aplicativos Mobile', issuer: 'UNISUAM' },
  { title: 'Desenvolvimento de Software para Internet (Back-end e Front-end)', issuer: 'UNISUAM' },
  { title: 'Gerência de Projetos de Software', issuer: 'UNISUAM' },
];

export interface Trajetoria {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
}

export const trajetoria: Trajetoria[] = [
  {
    title: 'Desenvolvedor Full Stack — Autônomo / Freelancer',
    subtitle: 'Clientes em serviços, finanças e telecomunicações',
    period: 'jan/2024 – atual',
    description:
      'Desenvolvimento full stack de sistemas sob demanda, cobrindo front-end, back-end, modelagem de banco de dados e deploy em produção.',
    highlights: [
      'Sistema financeiro Syre (React, Node.js, PostgreSQL)',
      'Plataforma de agendamento em monorepo Next.js + Express',
      'Auditoria e remediação de segurança em sistema PHP/MySQL',
    ],
    icon: Briefcase,
  },
  {
    title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    subtitle: 'UNISUAM — Centro Universitário Augusto Motta',
    period: 'jun/2022 – dez/2024',
    description: 'Formação com foco em engenharia de software, banco de dados, redes e desenvolvimento web.',
    highlights: [
      'Algoritmos, estruturas de dados e POO',
      'Modelagem de dados e bancos relacionais',
      'Projetos práticos de back-end e front-end',
    ],
    icon: GraduationCap,
  },
  {
    title: 'Aprendizado Contínuo',
    subtitle: 'Arquitetura, segurança e cloud',
    period: 'Permanente',
    description: 'Estudo constante de padrões de arquitetura, segurança de aplicações e infraestrutura moderna.',
    highlights: ['Clean Architecture e Repository Pattern', 'Docker & Docker Compose', 'Fundamentos de AWS'],
    icon: BookOpen,
  },
  {
    title: 'Próximo passo',
    subtitle: 'Backend Node.js ou Full Stack júnior',
    period: 'Atual',
    description: 'Buscando atuar em time de produto, contribuindo com entrega de valor e evolução técnica contínua.',
    highlights: ['Boas práticas de código', 'Metodologias ágeis', 'Comunicação e colaboração'],
    icon: Rocket,
  },
];

export const legacyIcons = { Code2, Terminal };
