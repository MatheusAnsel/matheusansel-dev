import { syncedTests } from './synced';

// "Como eu construo": cada tecnologia aparece com a prova de onde foi usada (ids de `projects`).
// Nada aqui e nivel de habilidade; so uso comprovado nos READMEs dos projetos.

export interface StackNode {
  id: string;
  label: string;
  usedIn: string[];
  note?: string;
}

export interface StackLayer {
  id: string;
  label: string;
  caption: string;
  nodes: StackNode[];
}

export const stackLayers: StackLayer[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    caption: 'Interfaces responsivas, tipadas e acessíveis',
    nodes: [
      { id: 'react', label: 'React', usedIn: ['oficina', 'syre', 'jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'nextjs', label: 'Next.js', usedIn: ['oficina', 'jotajogadbd', 'ecanbuy', 'barbearia'], note: 'App Router, Server Components e Server Actions' },
      { id: 'typescript', label: 'TypeScript', usedIn: ['oficina', 'syre', 'jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'tailwind', label: 'Tailwind CSS', usedIn: ['jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'framer', label: 'Framer Motion', usedIn: ['jotajogadbd', 'barbearia'] },
    ],
  },
  {
    id: 'apis',
    label: 'APIs',
    caption: 'Back-end em camadas, com contrato claro',
    nodes: [
      { id: 'node', label: 'Node.js', usedIn: ['oficina', 'syre', 'barbearia'] },
      { id: 'express', label: 'Express', usedIn: ['syre', 'barbearia'] },
      { id: 'rest', label: 'APIs REST', usedIn: ['syre', 'barbearia'] },
      { id: 'jwt', label: 'JWT', usedIn: ['oficina', 'syre', 'barbearia'] },
      { id: 'zod', label: 'Zod', usedIn: ['barbearia'] },
      { id: 'clean', label: 'Clean Architecture', usedIn: ['barbearia'], note: 'Com Repository Pattern' },
    ],
  },
  {
    id: 'dados',
    label: 'Dados',
    caption: 'Modelagem relacional, regras no banco e migrações',
    nodes: [
      { id: 'postgres', label: 'PostgreSQL', usedIn: ['oficina', 'syre', 'barbearia'] },
      { id: 'mysql', label: 'MySQL', usedIn: ['telecall'] },
      { id: 'prisma', label: 'Prisma', usedIn: ['barbearia'], note: 'Também no ITSM, projeto em desenvolvimento' },
      { id: 'triggers', label: 'Triggers', usedIn: ['syre'] },
      { id: 'migrations', label: 'Migrations', usedIn: ['oficina', 'syre'] },
      { id: 'redis', label: 'Redis', usedIn: ['oficina'], note: 'Upstash, para a conversa do bot' },
    ],
  },
  {
    id: 'seguranca',
    label: 'Segurança',
    caption: 'Camadas de proteção, da borda ao banco',
    nodes: [
      { id: 'bcrypt', label: 'bcrypt', usedIn: ['oficina', 'syre', 'telecall'] },
      { id: 'helmet', label: 'Helmet', usedIn: ['syre'] },
      { id: 'cors', label: 'CORS', usedIn: ['syre'] },
      { id: 'ratelimit', label: 'Rate limiting', usedIn: ['syre'] },
      { id: 'rls', label: 'RLS', usedIn: ['oficina'], note: 'Row Level Security no PostgreSQL' },
      { id: 'hmac', label: 'HMAC', usedIn: ['oficina'], note: 'Validação de webhook' },
      { id: 'sqli', label: 'SQL Injection', usedIn: ['telecall'], note: 'Prevenção com prepared statements' },
      { id: 'idor', label: 'IDOR', usedIn: ['telecall'], note: 'Validação de propriedade do recurso' },
    ],
  },
  {
    id: 'infra',
    label: 'Infraestrutura',
    caption: 'Do commit ao deploy',
    nodes: [
      { id: 'docker', label: 'Docker', usedIn: ['barbearia'] },
      { id: 'compose', label: 'Docker Compose', usedIn: ['barbearia'] },
      { id: 'actions', label: 'GitHub Actions', usedIn: ['oficina', 'syre'] },
      { id: 'vercel', label: 'Vercel', usedIn: ['oficina', 'syre', 'jotajogadbd', 'ecanbuy'] },
      { id: 'render', label: 'Render', usedIn: ['syre'] },
      { id: 'supabase', label: 'Supabase', usedIn: ['oficina', 'syre'] },
      { id: 'aws', label: 'AWS (fundamentos)', usedIn: ['telecall'], note: 'EC2 e Apache na demonstração do Telecall' },
    ],
  },
];

/** Conexoes entre tecnologias (bidirecionais). So pares que existem de fato nos projetos. */
export const stackRelations: [string, string][] = [
  ['react', 'nextjs'], ['react', 'typescript'], ['nextjs', 'typescript'], ['nextjs', 'tailwind'], ['react', 'framer'],
  ['nextjs', 'vercel'], ['nextjs', 'hmac'], ['nextjs', 'jwt'],
  ['node', 'express'], ['express', 'rest'], ['express', 'jwt'], ['express', 'zod'], ['express', 'clean'], ['express', 'helmet'],
  ['express', 'cors'], ['express', 'ratelimit'], ['jwt', 'bcrypt'], ['node', 'render'],
  ['clean', 'prisma'], ['prisma', 'postgres'], ['postgres', 'triggers'], ['postgres', 'migrations'], ['postgres', 'rls'],
  ['postgres', 'supabase'], ['mysql', 'sqli'], ['mysql', 'idor'], ['nextjs', 'redis'],
  ['docker', 'compose'], ['actions', 'vercel'], ['actions', 'postgres'], ['mysql', 'aws'],
];

export const studying = {
  label: 'Em estudo',
  items: [
    { label: 'NestJS', note: 'Aplicado no ITSM, projeto em desenvolvimento' },
    { label: 'Swagger/OpenAPI', note: 'Documentação de API' },
    { label: 'RabbitMQ', note: 'Mensageria' },
  ],
};

export interface SecurityStage {
  id: string;
  title: string;
  items: { concept: string; where: string }[];
}

/** Caminho de uma requisicao ate o banco, e onde cada protecao foi aplicada de fato. */
export const securityStages: SecurityStage[] = [
  {
    id: 'borda',
    title: 'Borda',
    items: [
      { concept: 'CORS restrito à origem do frontend', where: 'Syre' },
      { concept: 'Helmet (headers HTTP de segurança)', where: 'Syre' },
      { concept: 'Headers de segurança', where: 'EcanBuy' },
    ],
  },
  {
    id: 'tentativas',
    title: 'Limite de tentativas',
    items: [{ concept: 'Rate limiting geral e mais restrito no login', where: 'Syre' }],
  },
  {
    id: 'identidade',
    title: 'Identidade e sessão',
    items: [
      { concept: 'JWT em toda a API e bcrypt nas senhas', where: 'Syre' },
      { concept: 'JWT em cookie httpOnly e bcrypt', where: 'Oficina' },
      { concept: 'Sessões revisadas e senhas migradas para bcrypt', where: 'Telecall' },
    ],
  },
  {
    id: 'entrada',
    title: 'Integridade da entrada',
    items: [
      { concept: 'Webhook validado por HMAC, com comparação timing-safe', where: 'Oficina' },
      { concept: 'CPF e CNPJ validados por dígito verificador', where: 'Syre' },
      { concept: 'Entradas das Server Actions validadas', where: 'EcanBuy' },
    ],
  },
  {
    id: 'banco',
    title: 'Dados',
    items: [
      { concept: 'RLS em todas as tabelas, com teste que impede tabela sem RLS', where: 'Oficina' },
      { concept: 'Prepared statements contra SQL Injection', where: 'Telecall' },
      { concept: 'Validação de propriedade do recurso contra IDOR', where: 'Telecall' },
    ],
  },
];

// Numeros do README do Syre (sincronizados); se faltarem, valem os ultimos conferidos a mao.
const t = syncedTests ?? { total: 280, backend: 255, frontend: 25 };
export const qualityStats = {
  total: t.total,
  parts: [
    { value: t.backend, label: 'testes de back-end, contra PostgreSQL real' },
    { value: t.frontend, label: 'testes de front-end, com Testing Library' },
  ],
  source: 'Syre, conforme o README do repositório',
};

export interface QualityTool {
  name: string;
  what: string;
  where: string;
}

export const qualityTools: QualityTool[] = [
  { name: 'Vitest', what: 'Testes unitários e de integração', where: 'Syre e este portfólio' },
  { name: 'Supertest', what: 'Testes HTTP da API', where: 'Syre' },
  { name: 'React Testing Library', what: 'Interface testada como o usuário usa', where: 'Syre e este portfólio' },
  { name: 'node:test', what: 'Runner nativo do Node, sem framework externo', where: 'Oficina' },
  { name: 'PostgreSQL real nos testes', what: 'Triggers, transações e restrições verificados no banco, não simulados', where: 'Syre' },
  { name: 'GitHub Actions', what: 'Tipos, testes e build a cada push e pull request', where: 'Syre e Oficina' },
];

export const ciSteps = ['Push', 'Tipos', 'Testes', 'Build'];
