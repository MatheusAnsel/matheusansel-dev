import syreDashboard from '@/assets/projects/syre-dashboard.webp';
import syreVendas from '@/assets/projects/syre-vendas.webp';
import oficinaSite from '@/assets/projects/oficina-site.webp';
import oficinaServicos from '@/assets/projects/oficina-servicos.webp';
import itsmPainel from '@/assets/projects/itsm-painel.webp';
import itsmChamados from '@/assets/projects/itsm-chamados.webp';
import econSelic from '@/assets/projects/brasil-econ-selic.webp';
import econJuro from '@/assets/projects/brasil-econ-juro.webp';
import telecallHome from '@/assets/projects/telecall-home.webp';
import telecall2fa from '@/assets/projects/telecall-2fa.webp';
import barbioPreview from '@/assets/projects/barbio-preview.webp';
import jotaHero from '@/assets/projects/jotajogadbd-hero.webp';
import jotaAgenda from '@/assets/projects/jotajogadbd-agenda.webp';
import ecanbuyHome from '@/assets/projects/ecanbuy-home.webp';
import ecanbuyProdutos from '@/assets/projects/ecanbuy-produtos.webp';
import { profileFeatured, synced, syncedTests, testsPoint } from './synced';
import { syncSources } from './sync';
import type { SyncedShot } from '@/lib/readmeSync';

// Fonte: README de cada repositorio (e, para a Barbearia, que e privada, o LinkedIn).
// A ORDEM, o titulo, a descricao e as tecnologias seguem a tabela "Projetos em destaque" do README
// do perfil do GitHub (sincronizada); os projetos fora dela vem depois, na ordem desta lista.

export type PointTag = 'Segurança' | 'Dados' | 'Testes' | 'Infra' | 'Produto';

export interface Layer {
  label: string;
  tech: string[];
  note?: string;
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Finding {
  before: string;
  after: string;
}

export interface Project {
  id: string;
  title: string;
  kicker: string;
  status: string;
  pitch: string;
  layersLabel?: string;
  layers?: Layer[];
  findings?: Finding[];
  points: { tag: PointTag; text: string }[];
  stack: string[];
  shotKind?: 'desktop' | 'mobile' | 'single';
  shots?: Shot[];
  shotsCaption?: string;
  repo?: string;
  demo?: string;
  note?: string;
}

const baseProjects: Project[] = [
  {
    id: 'oficina',
    title: 'Sistema para Oficina Mecânica',
    kicker: 'Parada 799 · cliente real',
    status: 'Em produção',
    pitch:
      'Do levantamento de requisitos ao deploy, para uma oficina real: site com orçamento automatizado pelo WhatsApp e um sistema de gestão com ordens de serviço, clientes, veículos e dashboard de faturamento.',
    layersLabel: 'Fluxo do sistema',
    layers: [
      { label: 'Entrada', tech: ['Google', 'Instagram', 'Site Next.js 15'], note: 'O cliente chega pelo Google ou Instagram e começa o pedido pelo site.' },
      { label: 'WhatsApp', tech: ['WhatsApp Cloud API', 'Webhook'], note: 'Assinatura HMAC (X-Hub-Signature-256) com comparação timing-safe e deduplicação de mensagens reenviadas.' },
      { label: 'Fluxo do bot', tech: ['Máquina de estados', 'Redis (Upstash)'], note: 'Perguntas objetivas sobre veículo, ano, serviço e foto. A regra é uma função pura, coberta por testes.' },
      { label: 'Gestão', tech: ['Route Handlers', 'bcrypt', 'JWT em cookie httpOnly'], note: 'Ordens de serviço, clientes, veículos e dashboard, com login próprio.' },
      { label: 'Dados', tech: ['PostgreSQL (Supabase)', 'RLS', 'Migrations'], note: 'RLS em todas as tabelas da gestão. Um teste falha se uma tabela nova for criada sem RLS.' },
      { label: 'Entrega', tech: ['Vercel', 'GitHub Actions'], note: 'O CI roda checagem de tipos, lint, testes e build a cada push.' },
    ],
    points: [
      { tag: 'Segurança', text: 'Webhook do WhatsApp validado por HMAC, com deduplicação, porque a Meta reenvia webhooks.' },
      { tag: 'Segurança', text: 'Login com bcrypt e JWT em cookie httpOnly; RLS ligado em todas as tabelas da gestão.' },
      { tag: 'Dados', text: 'Total da ordem calculado no servidor, exclusão lógica para preservar o histórico financeiro e faturamento no fuso America/Sao_Paulo.' },
      { tag: 'Testes', text: 'Regras de status, totais, períodos, CSV e RLS cobertas por testes com node:test, rodando no CI.' },
      { tag: 'Produto', text: 'Exportação CSV pensada para o Excel em português, com proteção contra CSV injection.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'WhatsApp Cloud API', 'Supabase', 'Vercel'],
    shotKind: 'desktop',
    shots: [
      { src: oficinaSite, alt: 'Site da oficina com o botão de orçamento pelo WhatsApp', width: 1200, height: 750 },
      { src: oficinaServicos, alt: 'Seção do site em que o cliente escolhe o que está acontecendo com o carro', width: 1152, height: 876 },
    ],
    shotsCaption: 'Capturas reais do site publicado.',
    repo: 'https://github.com/MatheusAnsel/Sistema-para-oficina',
    demo: 'https://parada799.vercel.app',
  },
  {
    id: 'syre',
    title: 'Syre',
    kicker: 'Sistema de controle financeiro',
    status: 'Publicado',
    pitch:
      'Sistema de controle financeiro feito para ir à produção: clientes, fornecedores, estoque, vendas e contas a receber, com API REST própria e autenticação JWT.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Frontend', tech: ['React 18', 'TypeScript', 'Vite', 'Recharts'], note: 'Dashboard, sete módulos e tratamento de erro da API.' },
      { label: 'API', tech: ['Node.js', 'Express', 'JWT', 'Rate limiting', 'Helmet', 'CORS'], note: 'routes → middleware → controllers. JWT em toda a API, exceto no login.' },
      { label: 'Regras no banco', tech: ['Triggers', 'Transações'], note: 'Baixa de estoque e datas mantidas por triggers. Venda sem estoque é recusada.' },
      { label: 'Dados', tech: ['PostgreSQL', '8 tabelas', 'UUID', 'SSL'], note: 'Migrations versionadas e restrições no banco.' },
      { label: 'Entrega', tech: ['Vercel', 'Render', 'Supabase', 'GitHub Actions'], note: 'Frontend, API e banco implantados de forma independente. O CI sobe um PostgreSQL 16 para os testes.' },
    ],
    points: [
      { tag: 'Segurança', text: 'JWT obrigatório; resposta idêntica para usuário inexistente e senha errada, o que evita enumeração de e-mails.' },
      { tag: 'Segurança', text: 'Rate limiting geral e mais restrito no login, Helmet, CORS restrito e erros genéricos em produção.' },
      { tag: 'Dados', text: 'Total da venda calculado no servidor, recebimento nunca acima do saldo e CPF/CNPJ validados por dígito verificador.' },
      { tag: 'Testes', text: '280 testes: 255 no back-end contra PostgreSQL real e 25 no front-end com Testing Library.' },
      { tag: 'Infra', text: 'Problemas reais de deploy e de testes documentados no README, cada um com a correção aplicada.' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'GitHub Actions'],
    shotKind: 'desktop',
    shots: [
      { src: syreDashboard, alt: 'Dashboard do Syre com indicadores e gráfico de vendas', width: 1200, height: 750 },
      { src: syreVendas, alt: 'Listagem de vendas do Syre por status', width: 1200, height: 750 },
    ],
    shotsCaption: 'Capturas reais da aplicação, com dados fictícios de demonstração.',
    repo: 'https://github.com/MatheusAnsel/syre',
    demo: 'https://syre-six.vercel.app',
    note: 'A demonstração exige login, que é a autenticação JWT em ação. Para acessar, me chame pelo LinkedIn.',
  },
  {
    id: 'itsm',
    title: 'ITSM',
    kicker: 'Service desk e ativos de TI',
    status: 'Publicado',
    pitch:
      'Sistema web para registrar, acompanhar e resolver chamados de suporte de TI, controlar o parque de equipamentos e medir o atendimento por SLA, com painel gerencial e trilha de auditoria.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Frontend', tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Recharts'], note: 'Painel gerencial, fila de chamados e telas diferentes para solicitante, atendente, gestor e administrador.' },
      { label: 'API', tech: ['NestJS', 'class-validator', 'Zod', 'Helmet', 'Rate limiting', 'Swagger'], note: 'Cada módulo tem controller, service, DTOs e repositório. Status e SLA são funções puras, testáveis sem banco.' },
      { label: 'Sessão', tech: ['Access token em memória', 'Refresh token rotativo', 'Cookie httpOnly'], note: 'Refresh guardado como hash; o reuso de um token já usado derruba todas as sessões do usuário.' },
      { label: 'Dados', tech: ['PostgreSQL 16', 'Prisma', 'Migrations'], note: 'Repositórios com Prisma em produção e em memória nos testes.' },
      { label: 'Entrega', tech: ['Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render'], note: 'O CI roda tipos, lint, testes, migrations, e2e, build e npm audit, e constrói as imagens Docker.' },
    ],
    points: [
      { tag: 'Segurança', text: 'O solicitante só vê os próprios chamados, e a API responde 404, não 403, para não revelar que os de outras pessoas existem.' },
      { tag: 'Segurança', text: 'Anexos validados pelos bytes do arquivo, gravados com nome aleatório e baixados só por rota autenticada.' },
      { tag: 'Dados', text: 'SLA de primeira resposta e de resolução por prioridade, com pausa enquanto o chamado aguarda o usuário, e trava otimista (409) contra edição simultânea.' },
      { tag: 'Testes', text: 'Mais de 190 testes unitários na API, cerca de 80 no frontend, 27 de integração contra PostgreSQL 16 real e 9 no navegador com Playwright.' },
      { tag: 'Infra', text: 'Logs em JSON com requestId, /api/health com o commit em execução e checagem da demonstração depois de cada deploy.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker'],
    shotKind: 'desktop',
    shots: [
      { src: itsmPainel, alt: 'Painel gerencial do ITSM com chamados em aberto, cumprimento de SLA e volume diário', width: 1200, height: 750 },
      { src: itsmChamados, alt: 'Fila de chamados do ITSM com filtros, busca e indicador de SLA', width: 1200, height: 750 },
    ],
    shotsCaption: 'Capturas reais da demonstração, com dados fictícios.',
    repo: 'https://github.com/MatheusAnsel/ITSM',
    demo: 'https://itsm-demo-six.vercel.app',
    note: 'A tela de login tem botões para entrar como gestor, atendente ou solicitante. A API fica em plano gratuito e dorme sem uso: o primeiro acesso pode levar cerca de um minuto.',
  },
  {
    id: 'brasil-econ',
    title: 'brasil-econ-dashboard',
    kicker: 'Dados reais do Banco Central',
    status: 'Publicado',
    pitch:
      'Dashboard de indicadores econômicos do Brasil. Um ETL coleta séries históricas do Banco Central, grava no PostgreSQL, e uma API em Node.js e TypeScript as serve para um front em Next.js com Selic, inflação, juro real e câmbio.',
    layersLabel: 'Fluxo dos dados',
    layers: [
      { label: 'Fonte', tech: ['Banco Central (SGS)'], note: 'Selic meta e diária, IPCA mensal e em 12 meses e dólar PTAX, desde 2005.' },
      { label: 'ETL', tech: ['Node.js', 'TypeScript', 'Upsert'], note: 'Idempotente e incremental (reprocessa os últimos 60 dias), com retentativa e registro de cada execução em etl_runs.' },
      { label: 'Dados', tech: ['PostgreSQL', 'Drizzle', 'Migrations'], note: 'Chave primária em (series_id, date): rodar o ETL de novo não duplica nada.' },
      { label: 'API', tech: ['Fastify', 'Zod', 'OpenAPI 3.1', 'Helmet', 'Rate limiting'], note: 'Os schemas Zod que validam as requisições também geram a documentação.' },
      { label: 'Cache', tech: ['Redis'], note: 'A chave leva a versão do último ETL: carga nova invalida o cache sem apagar nada. Com o Redis fora do ar, a resposta sai do banco.' },
      { label: 'Entrega', tech: ['Next.js', 'Recharts', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render', 'Supabase'] },
    ],
    points: [
      { tag: 'Dados', text: 'Juro real pela equação de Fisher e correlação de Pearson entre Selic e IPCA com defasagem de 0 a 24 meses.' },
      { tag: 'Dados', text: 'Uma série que falha não interrompe as outras, e a execução fica registrada com status de erro.' },
      { tag: 'Testes', text: '87 testes com Vitest contra PostgreSQL e Redis reais; o CI falha se a cobertura cair abaixo do mínimo exigido.' },
      { tag: 'Infra', text: 'O CI sobe a stack inteira em Docker e faz um teste de fumaça, incluindo uma resposta MISS e depois HIT no cache.' },
      { tag: 'Segurança', text: 'API pública sem login, protegida com Helmet, limite de 120 requisições por minuto por IP e CORS fechado em produção.' },
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Next.js'],
    shotKind: 'desktop',
    shots: [
      { src: econSelic, alt: 'Manchete com a Selic, o IPCA em 12 meses e o juro real atuais, e o gráfico de Selic e IPCA', width: 1200, height: 534 },
      { src: econJuro, alt: 'Gráfico de juro real e início do gráfico de dólar e Selic', width: 1200, height: 534 },
    ],
    shotsCaption: 'Capturas reais da demonstração, com dados do Banco Central.',
    repo: 'https://github.com/MatheusAnsel/brasil-econ-dashboard',
    demo: 'https://brasil-econ-dashboard-apps.vercel.app',
    note: 'A API fica em plano gratuito e dorme sem uso: o primeiro acesso pode levar até um minuto.',
  },
  {
    id: 'jotajogadbd',
    title: 'JotaJogaDBD',
    kicker: 'Site de criador de conteúdo · cliente real',
    status: 'Publicado',
    pitch:
      'Site institucional entregue a um streamer de Dead by Daylight, desenvolvido em colaboração com Marina Barbs. O cliente atualiza links e imagens sem depender de programador.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Conteúdo editável', tech: ['/config', 'socials.ts', 'site.ts'], note: 'Links, textos, estatísticas, agenda e clipes isolados em arquivos de configuração.' },
      { label: 'Seções', tech: ['React 18', 'TypeScript', 'Tailwind CSS'], note: 'Uma seção por arquivo: Hero, Estatísticas, Sobre, Conteúdos, Clipes, Agenda, Comunidade e Apoie.' },
      { label: 'Framework', tech: ['Next.js 15', 'App Router', 'Server Components'], note: 'SEO com sitemap e robots.' },
      { label: 'Movimento', tech: ['Framer Motion'], note: 'Reveals de scroll, hover 3D e tela de loading.' },
      { label: 'Entrega', tech: ['Vercel'] },
    ],
    points: [
      { tag: 'Produto', text: 'Arquitetura pensada para quem vai manter: nenhum link ou texto fica fixo dentro dos componentes.' },
      { tag: 'Produto', text: 'Seções implementadas na ordem do briefing do cliente.' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    shotKind: 'desktop',
    shots: [
      { src: jotaHero, alt: 'Início do site JotaJogaDBD, com título em laranja sobre fundo preto, botões Assistir Agora e Entrar no Discord e o streamer à direita', width: 1200, height: 750 },
      { src: jotaAgenda, alt: 'Seção Agenda de Lives do site JotaJogaDBD, com seis cartões de dias da semana e horário das 18h', width: 1200, height: 750 },
    ],
    shotsCaption: 'Capturas reais do site publicado.',
    repo: 'https://github.com/MatheusAnsel/streamer-landing-page',
    demo: 'https://streamer-landing-page-sigma.vercel.app',
  },
  {
    id: 'ecanbuy',
    title: 'EcanBuy',
    kicker: 'Loja de dropshipping headless',
    status: 'Projeto próprio',
    pitch:
      'Front-end de uma loja de dropshipping integrado à Shopify pela Storefront API: catálogo, carrinho, cupons e checkout vêm da Shopify, e o DropshipBot importa os produtos e cumpre os pedidos.',
    layersLabel: 'Fluxo de compra',
    layers: [
      { label: 'Cliente', tech: ['Next.js 16', 'React 19', 'Tailwind CSS 4'], note: 'Catálogo, página de produto por handle, carrinho e cupom.' },
      { label: 'Servidor', tech: ['Server Components', 'Server Actions'], note: 'Entradas das Server Actions validadas, erros genéricos para o cliente e headers de segurança.' },
      { label: 'Shopify', tech: ['Storefront API (GraphQL)'], note: 'Carrinho persistido na Shopify e cupons validados por ela.' },
      { label: 'Checkout', tech: ['Checkout hospedado pela Shopify'] },
      { label: 'Fulfillment', tech: ['DropshipBot'], note: 'Importação de produtos e envio dos pedidos aos fornecedores.' },
    ],
    points: [
      { tag: 'Segurança', text: 'Entradas validadas nas Server Actions, headers de segurança e dependências sem vulnerabilidades conhecidas no npm audit.' },
      { tag: 'Produto', text: 'Modo demonstração com catálogo local, para desenvolver a interface sem a Shopify configurada.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Shopify Storefront API'],
    shotKind: 'desktop',
    shots: [
      { src: ecanbuyHome, alt: 'Página inicial da EcanBuy com chamada Vista o seu ritmo e um tênis ilustrado ao fundo', width: 1200, height: 750 },
      { src: ecanbuyProdutos, alt: 'Listagem de produtos da EcanBuy com filtros por categoria e cartões com preço', width: 1200, height: 750 },
    ],
    shotsCaption: 'Capturas reais da loja em modo demonstração, com o catálogo local do repositório.',
    repo: 'https://github.com/MatheusAnsel/Ecanbuy',
    demo: 'https://ecanbuy.vercel.app/',
  },
  {
    id: 'telecall',
    title: 'Telecall / ConnectCall',
    kicker: 'Auditoria de segurança',
    status: 'Acadêmico, revisado depois',
    pitch:
      'Projeto acadêmico em grupo (PHP e MySQL). Meses depois, revisitei o código sozinho e fiz uma auditoria e correção completa de segurança, documentada no repositório.',
    findings: [
      { before: 'Consultas SQL montadas por concatenação de string', after: 'Prepared statements (mysqli) em cadastro, login, edição e exclusão' },
      { before: 'Senhas armazenadas em texto puro', after: 'Hash com bcrypt (password_hash e password_verify)' },
      { before: 'Credenciais de banco versionadas no código', after: 'Removidas do histórico; variáveis de ambiente documentadas para produção' },
      { before: 'Falhas de controle de sessão', after: 'Revisão do login/logout e checagem de sessão nas páginas protegidas' },
      { before: 'Possível IDOR: acesso a registros de outros usuários pelo ID na URL', after: 'Validação de propriedade do recurso antes de editar ou excluir' },
    ],
    points: [
      { tag: 'Segurança', text: 'Cinco classes de vulnerabilidade encontradas e corrigidas, cada uma com a correção descrita no README.' },
      { tag: 'Produto', text: 'Geração de PDF (DOMPDF), SMS programável e estrutura modular separando páginas, PDF e SMS.' },
    ],
    stack: ['PHP', 'MySQL', 'bcrypt'],
    shotKind: 'desktop',
    shots: [
      { src: telecallHome, alt: 'Página principal do Telecall com banners dos serviços', width: 1200, height: 750 },
      { src: telecall2fa, alt: 'Página do Telecall que explica a autenticação de dois fatores', width: 1200, height: 750 },
    ],
    shotsCaption: 'Capturas reais da aplicação.',
    repo: 'https://github.com/MatheusAnsel/ConnectCall',
    note: 'A demonstração na AWS foi desativada; o código continua no GitHub.',
  },
  {
    id: 'barbearia',
    title: 'Plataforma de agendamento para barbearias',
    kicker: 'Barbearia do Barbio · cliente real',
    status: 'Código não público',
    pitch:
      'Monorepo com front-end Next.js e API REST em camadas para uma barbearia. O repositório é privado, então aqui está a arquitetura e uma prévia real do site.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Frontend', tech: ['Next.js 14', 'App Router', 'TypeScript', 'Tailwind CSS'], note: 'Identidade visual própria e SEO técnico com JSON-LD.' },
      { label: 'API REST', tech: ['Node.js', 'Express', 'JWT', 'Zod'], note: 'Autenticação JWT, validação de entrada e área /minha-conta.' },
      { label: 'Camadas', tech: ['Clean Architecture', 'Repository Pattern'], note: 'Regras de negócio separadas da infraestrutura.' },
      { label: 'Dados', tech: ['Prisma', 'PostgreSQL'] },
      { label: 'Entrega', tech: ['Docker Compose'], note: 'Ambiente orquestrado com Docker Compose.' },
    ],
    points: [
      { tag: 'Produto', text: 'Agendamento encaminhado ao Trinks, que segue como fonte oficial da agenda.' },
      { tag: 'Infra', text: 'Bug de alias de path do TypeScript que só aparecia no build Docker de produção, diagnosticado e corrigido.' },
    ],
    stack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    shotKind: 'single',
    shots: [{ src: barbioPreview, alt: 'Prévia do site da Barbearia do Barbio, com tema preto e dourado', width: 1200, height: 585 }],
    shotsCaption: 'Prévia real do site. O código não é público.',
  },
];

/**
 * Aplica por cima do texto escrito aqui o que foi sincronizado do GitHub. Sem dado sincronizado,
 * vale o que esta acima. Arquitetura, pontos de engenharia e status continuam sendo editoriais.
 *
 * - README do perfil (vitrine "Projetos em destaque"): ordem, titulo, descricao e tecnologias.
 * - README do projeto: demo, achados (Telecall), contagem de testes (Syre), capturas de tela e,
 *   para quem nao esta na vitrine do perfil, descricao e tecnologias.
 *
 * Capturas: se o README do repositorio trouxer imagens suficientes e com a orientacao do layout do
 * projeto (duas em pe para mobile, duas deitadas para desktop, uma qualquer para single), elas
 * substituem as de src/assets. Se nao houver, a capa do perfil serve para o layout de uma imagem;
 * senao ficam as de src/assets.
 */
export function shotsFor(p: Project, synced: SyncedShot[] = [], cover?: SyncedShot): Shot[] | undefined {
  // Sem layout definido o site nao sabe exibir capturas: ignora as do README em vez de quebrar.
  if (!p.shotKind) return p.shots;
  const need = p.shotKind === 'single' ? 1 : 2;
  const fits = (s: SyncedShot) =>
    p.shotKind === 'mobile' ? s.height > s.width : p.shotKind === 'desktop' ? s.width >= s.height : true;
  const usable = synced.filter(fits);
  if (usable.length >= need) return usable.slice(0, need);
  if (need === 1 && cover && fits(cover)) return [cover];
  return p.shots;
}

function applySynced(p: Project): Project {
  const s = synced.projects[p.id] ?? {};
  const source = syncSources.find((x) => x.id === p.id);
  const featured = profileFeatured.find((f) => source && f.repo.toLowerCase() === source.repo.toLowerCase());
  return {
    ...p,
    title: featured?.title ?? p.title,
    pitch: featured?.pitch ?? s.pitch ?? p.pitch,
    stack: featured?.stack.length ? featured.stack : s.stack?.length ? s.stack : p.stack,
    demo: source?.demo === 'homepage' ? (s.demo ?? featured?.demo ?? p.demo) : p.demo,
    findings: s.findings?.length ? s.findings : p.findings,
    shots: shotsFor(p, s.shots, featured?.cover),
    points:
      p.id === 'syre' && syncedTests
        ? p.points.map((pt) => (pt.tag === 'Testes' ? { ...pt, text: testsPoint(syncedTests) } : pt))
        : p.points,
  };
}

/** Posicao na vitrine do perfil; quem nao esta nela vai para o fim, na ordem de baseProjects. */
function profileRank(p: Project): number {
  const repo = syncSources.find((x) => x.id === p.id)?.repo.toLowerCase();
  const i = repo ? profileFeatured.findIndex((f) => f.repo.toLowerCase() === repo) : -1;
  return i < 0 ? Number.MAX_SAFE_INTEGER : i;
}

export const projects: Project[] = baseProjects
  .map((p, i) => ({ p: applySynced(p), i }))
  .sort((a, b) => profileRank(a.p) - profileRank(b.p) || a.i - b.i)
  .map(({ p }) => p);

/** Data da ultima atualizacao dos dados vindos do GitHub (vazia se nunca sincronizou). */
export const syncedAt = synced.generatedAt;
