import { Award, Briefcase, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Fonte do conteudo: README do perfil no GitHub (MatheusAnsel/MatheusAnsel), os READMEs dos
// repositorios dos projetos e o perfil do LinkedIn. Se algo mudar la, atualize aqui.
// Regra do projeto: nada de metrica, tecnologia ou experiencia que nao exista nessas fontes.

export const developerInfo = {
  name: 'Matheus Ansel',
  fullName: 'Matheus de Almeida Ansel',
  firstName: 'Matheus',
  lastName: 'Ansel',
  role: 'Desenvolvedor Full Stack',
  stackLine: ['Node.js', 'TypeScript', 'React', 'PostgreSQL'],
  heroIntro:
    'Construo aplicações web completas, do banco de dados à interface, com APIs REST autenticadas e código organizado em camadas. Tecnólogo em Análise e Desenvolvimento de Sistemas, atuo de forma autônoma desde 2024.',
  location: 'Rio de Janeiro, RJ — Brasil (aberto a remoto)',
  email: 'contato.matheusansel@gmail.com',
  phone: '+55 (21) 98691-9858',
  availability: 'Busco minha primeira posição formal: Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior',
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

/** Como trabalho: so o que os READMEs dos projetos comprovam, mais a posicao sobre IA. */
export const workStyle = {
  title: 'Como eu trabalho',
  items: [
    'Parto do problema real do cliente: levantamento de requisitos antes de escolher tecnologia.',
    'Documento decisões técnicas e débitos conhecidos no README, em vez de esconder o que ficou pendente.',
    'Quando encontro um bug, ele vira teste de regressão e entra no histórico do projeto.',
  ],
  ai:
    'Uso IA como ferramenta de desenvolvimento para ganhar produtividade, mas continuo responsável pela arquitetura, implementação, debugging, segurança, testes e decisões técnicas.',
};

export interface Experience {
  title: string;
  period: string;
  description: string;
  items: string[];
}

export const experience: Experience[] = [
  {
    title: 'Desenvolvedor Full Stack — Autônomo',
    period: 'jan/2024 – atual',
    description: 'Sites e sistemas web sob demanda, do banco de dados ao deploy.',
    items: [
      'Entregas para um criador de conteúdo, uma oficina mecânica e uma barbearia',
      'Front-end, back-end, modelagem de dados e deploy na Vercel, Render e Supabase',
      'Levantamento de requisitos direto com o cliente',
    ],
  },
  {
    title: 'Suporte técnico de TI — Autônomo',
    period: '2019 – atual',
    description: 'Atendimento prático de manutenção e diagnóstico.',
    items: ['Manutenção, montagem e diagnóstico de hardware e software', 'Instalação e configuração de equipamentos'],
  },
  {
    title: 'Comércio digital — Autônomo',
    period: 'dez/2019 – atual',
    description: 'Operação de comércio digital, com gestão de comunidade online como voluntário (fev/2023 – dez/2024).',
    items: ['Atendimento ao cliente', 'Controle de estoque e vendas online', 'Moderação e organização de conteúdo'],
  },
];

export const education = {
  title: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
  institution: 'UNISUAM — Centro Universitário Augusto Motta',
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
  { year: '2024+', title: 'Desenvolvimento web autônomo', text: 'Sistemas completos para clientes reais: oficina mecânica, barbearia e criador de conteúdo, além de projetos próprios como o Syre.' },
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
  { title: 'Desenvolvimento de Software para Internet (Back-end e Front-end)', issuer: 'UNISUAM' },
  { title: 'Infraestrutura e Arquiteturas para Suporte às Aplicações', issuer: 'UNISUAM' },
  { title: 'Desenvolvimento de Aplicativos Mobile', issuer: 'UNISUAM' },
  { title: 'Gerência de Projetos de Software', issuer: 'UNISUAM' },
];
