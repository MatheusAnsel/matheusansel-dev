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
      { id: 'react', label: 'React', usedIn: ['oficina', 'syre', 'itsm', 'jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'nextjs', label: 'Next.js', usedIn: ['oficina', 'itsm', 'brasil-econ', 'jotajogadbd', 'ecanbuy', 'barbearia'], note: 'App Router, Server Components e Server Actions' },
      { id: 'typescript', label: 'TypeScript', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ', 'jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'tailwind', label: 'Tailwind CSS', usedIn: ['itsm', 'jotajogadbd', 'ecanbuy', 'barbearia'] },
      { id: 'framer', label: 'Framer Motion', usedIn: ['jotajogadbd', 'barbearia'] },
    ],
  },
  {
    id: 'apis',
    label: 'APIs',
    caption: 'Back-end em camadas, com contrato claro',
    nodes: [
      { id: 'node', label: 'Node.js', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ', 'barbearia'] },
      { id: 'express', label: 'Express', usedIn: ['syre', 'barbearia'] },
      { id: 'nestjs', label: 'NestJS', usedIn: ['itsm'], note: 'Módulos com controller, service, DTOs e repositório' },
      { id: 'rest', label: 'APIs REST', usedIn: ['syre', 'itsm', 'brasil-econ', 'barbearia'] },
      { id: 'openapi', label: 'OpenAPI', usedIn: ['syre', 'itsm', 'brasil-econ'], note: 'Documentação com Swagger UI' },
      { id: 'jwt', label: 'JWT', usedIn: ['oficina', 'syre', 'itsm', 'barbearia'], note: 'Refresh token rotativo no Syre e no ITSM' },
      { id: 'zod', label: 'Zod', usedIn: ['itsm', 'brasil-econ', 'barbearia'] },
      { id: 'clean', label: 'Clean Architecture', usedIn: ['barbearia'], note: 'Com Repository Pattern' },
    ],
  },
  {
    id: 'dados',
    label: 'Dados',
    caption: 'Modelagem relacional, regras no banco e migrações',
    nodes: [
      { id: 'postgres', label: 'PostgreSQL', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ', 'barbearia'] },
      { id: 'prisma', label: 'Prisma', usedIn: ['itsm', 'barbearia'] },
      { id: 'triggers', label: 'Triggers', usedIn: ['syre'] },
      { id: 'migrations', label: 'Migrations', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ'] },
      { id: 'redis', label: 'Redis', usedIn: ['oficina', 'brasil-econ'], note: 'Estado da conversa do bot na Oficina e cache versionado no brasil-econ-dashboard' },
    ],
  },
  {
    id: 'seguranca',
    label: 'Segurança',
    caption: 'Camadas de proteção, da borda ao banco',
    nodes: [
      { id: 'refresh', label: 'Refresh token rotativo', usedIn: ['syre', 'itsm'], note: 'No ITSM, o reuso de um token derruba todas as sessões' },
      { id: 'perfis', label: 'Perfis de acesso', usedIn: ['syre', 'itsm'], note: 'Cada perfil vê e faz só o que lhe cabe' },
      { id: 'rls', label: 'RLS', usedIn: ['oficina'], note: 'Row Level Security no PostgreSQL' },
      { id: 'hmac', label: 'HMAC', usedIn: ['oficina'], note: 'Validação de webhook' },
      { id: 'ratelimit', label: 'Rate limiting', usedIn: ['syre', 'itsm', 'brasil-econ'] },
    ],
  },
  {
    id: 'infra',
    label: 'Infraestrutura',
    caption: 'Do commit ao deploy',
    nodes: [
      { id: 'docker', label: 'Docker', usedIn: ['itsm', 'brasil-econ', 'barbearia'] },
      { id: 'compose', label: 'Docker Compose', usedIn: ['itsm', 'brasil-econ', 'barbearia'] },
      { id: 'actions', label: 'GitHub Actions', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ'] },
      { id: 'vercel', label: 'Vercel', usedIn: ['oficina', 'syre', 'itsm', 'brasil-econ', 'jotajogadbd', 'ecanbuy'] },
      { id: 'render', label: 'Render', usedIn: ['syre', 'itsm', 'brasil-econ'] },
      { id: 'supabase', label: 'Supabase', usedIn: ['oficina', 'syre', 'brasil-econ'] },
    ],
  },
];

/** Conexoes entre tecnologias (bidirecionais). So pares que existem de fato nos projetos. */
export const stackRelations: [string, string][] = [
  ['react', 'nextjs'], ['react', 'typescript'], ['nextjs', 'typescript'], ['nextjs', 'tailwind'], ['react', 'framer'],
  ['nextjs', 'vercel'], ['nextjs', 'hmac'], ['nextjs', 'jwt'],
  ['node', 'express'], ['express', 'rest'], ['express', 'jwt'], ['express', 'zod'], ['express', 'clean'],
  ['express', 'ratelimit'], ['jwt', 'refresh'], ['refresh', 'perfis'], ['node', 'render'],
  ['clean', 'prisma'], ['prisma', 'postgres'], ['postgres', 'triggers'], ['postgres', 'migrations'], ['postgres', 'rls'],
  ['postgres', 'supabase'], ['nextjs', 'redis'],
  ['docker', 'compose'], ['actions', 'vercel'], ['actions', 'postgres'],
  ['node', 'nestjs'], ['nestjs', 'prisma'], ['nestjs', 'openapi'], ['nestjs', 'jwt'], ['nestjs', 'perfis'],
  ['zod', 'openapi'], ['node', 'redis'], ['actions', 'docker'],
];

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
      { concept: 'Limite de tentativas, mais restrito no login', where: 'Syre' },
      { concept: 'Limite de 120 requisições por minuto por IP', where: 'brasil-econ' },
    ],
  },
  {
    id: 'identidade',
    title: 'Identidade e sessão',
    items: [
      { concept: 'Refresh token rotativo guardado como hash; reuso derruba todas as sessões', where: 'ITSM' },
      { concept: 'Refresh token rotativo e perfis de acesso', where: 'Syre' },
      { concept: 'Resposta idêntica para usuário inexistente e senha errada', where: 'Syre' },
    ],
  },
  {
    id: 'entrada',
    title: 'Integridade da entrada',
    items: [
      { concept: 'Webhook validado por HMAC, com comparação timing-safe e deduplicação', where: 'Oficina' },
      { concept: 'Anexos validados pelos bytes do arquivo, não pela extensão', where: 'ITSM' },
      { concept: 'CPF e CNPJ validados por dígito verificador', where: 'Syre' },
    ],
  },
  {
    id: 'acesso',
    title: 'Acesso aos dados',
    items: [
      { concept: 'RLS em todas as tabelas, com teste que impede tabela sem RLS', where: 'Oficina' },
      { concept: 'Solicitante só vê os próprios chamados (404, não 403, para os dos outros)', where: 'ITSM' },
      { concept: 'Trava otimista contra edição simultânea', where: 'ITSM' },
    ],
  },
];

// Numeros do README do Syre (sincronizados); se faltarem, valem os ultimos conferidos a mao
// (19/11/2026, rodando a suite: 259 no backend e 31 no frontend).
const t = syncedTests ?? { total: 290, backend: 259, frontend: 31 };

// Total somado de todos os projetos (mesmo calculo do SVG do GitHub README).
// Syre: sincronizado; ITSM: ~306 (190+ unit + ~80 front + 27 integracao + 9 e2e);
// brasil-econ-dashboard: 96. Arredondado (~) porque ITSM e aproximado.
const itsmApprox = 306;
const brasilEcon = 96;
const allProjectsTotal = t.total + itsmApprox + brasilEcon;

export const qualityStats = {
  /** Total somado nos projetos (Syre + ITSM + brasil-econ-dashboard). */
  total: allProjectsTotal,
  /** Numero do Syre isolado, usado nos pontos do projeto. */
  syreTotal: t.total,
  parts: [
    { value: t.total, label: 'no Syre (Vitest + Supertest + RTL)' },
    // O README do ITSM da numeros aproximados ("mais de 190", "cerca de 80"): o site mostra com ~.
    { value: itsmApprox, approx: true, label: 'no ITSM (Jest, Supertest, RTL e Playwright)' },
    { value: brasilEcon, label: 'no brasil-econ-dashboard (Vitest contra PostgreSQL e Redis reais)' },
  ],
  source: 'somados nos projetos, conforme o README de cada repositório',
};

export interface QualityTool {
  name: string;
  what: string;
  where: string;
}

export const qualityTools: QualityTool[] = [
  { name: 'Vitest', what: 'Testes unitários e de integração', where: 'Syre, brasil-econ-dashboard e este portfólio' },
  { name: 'Jest', what: 'Testes unitários e de serviço da API', where: 'ITSM' },
  { name: 'Supertest', what: 'Testes HTTP da API', where: 'Syre e ITSM' },
  { name: 'Playwright', what: 'Fluxos completos testados num navegador real', where: 'ITSM' },
  { name: 'React Testing Library', what: 'Interface testada como o usuário usa', where: 'Syre e este portfólio' },
  { name: 'node:test', what: 'Runner nativo do Node, sem framework externo', where: 'Oficina' },
  { name: 'PostgreSQL real nos testes', what: 'SQL, triggers, transações e restrições verificados no banco, não simulados', where: 'Syre, ITSM e brasil-econ-dashboard' },
  { name: 'GitHub Actions', what: 'Tipos, testes e build a cada push e pull request', where: 'Syre, Oficina, ITSM e brasil-econ-dashboard' },
];

export const ciSteps = ['Push', 'Tipos', 'Testes', 'Build'];
