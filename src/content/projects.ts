import syreDashboard from '@/assets/projects/syre-dashboard.webp';
import syreVendas from '@/assets/projects/syre-vendas.webp';
import oficinaDashboard from '@/assets/projects/oficina-dashboard.webp';
import oficinaOs from '@/assets/projects/oficina-os.webp';
import barbioPreview from '@/assets/projects/barbio-preview.webp';
import jotaHero from '@/assets/projects/jotajogadbd-hero.webp';
import jotaAgenda from '@/assets/projects/jotajogadbd-agenda.webp';
import ecanbuyHome from '@/assets/projects/ecanbuy-home.webp';
import ecanbuyProdutos from '@/assets/projects/ecanbuy-produtos.webp';
import { synced, syncedTests, testsPoint } from './synced';
import { syncSources } from './sync';
import type { SyncedShot } from '@/lib/readmeSync';

// Fonte: README de cada repositorio (e, para a Barbearia, que e privada, o LinkedIn e o
// README do perfil). Ordem = prioridade pedida: Oficina, Syre, JotaJogaDBD, EcanBuy, Telecall, Barbearia.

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
    shotKind: 'mobile',
    shots: [
      { src: oficinaDashboard, alt: 'Dashboard da gestão no celular, com faturamento do mês, veículos no pátio e serviços em andamento', width: 560, height: 1165 },
      { src: oficinaOs, alt: 'Lista de ordens de serviço no celular, com filtro por status e busca', width: 560, height: 1019 },
    ],
    shotsCaption: 'Capturas reais da gestão, no celular.',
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
    shotsCaption: 'Capturas reais da aplicação, tiradas do README do repositório.',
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
 * Aplica por cima do texto escrito aqui o que foi sincronizado do README (descricao, tecnologias,
 * demo, achados, contagem de testes e capturas de tela). Sem dado sincronizado, vale o que esta acima.
 * Arquitetura, pontos de engenharia e status continuam sendo editoriais.
 *
 * Capturas: se o README do repositorio trouxer imagens suficientes e com a orientacao do layout do
 * projeto (duas em pe para mobile, duas deitadas para desktop, uma qualquer para single), elas
 * substituem as de src/assets; senao ficam as de la.
 */
export function shotsFor(p: Project, synced: SyncedShot[] = []): Shot[] | undefined {
  // Sem layout definido o site nao sabe exibir capturas: ignora as do README em vez de quebrar.
  if (!p.shotKind) return p.shots;
  const need = p.shotKind === 'single' ? 1 : 2;
  const fits = (s: SyncedShot) =>
    p.shotKind === 'mobile' ? s.height > s.width : p.shotKind === 'desktop' ? s.width >= s.height : true;
  const usable = synced.filter(fits);
  return usable.length >= need ? usable.slice(0, need) : p.shots;
}

function applySynced(p: Project): Project {
  const s = synced.projects[p.id];
  if (!s) return p;
  const source = syncSources.find((x) => x.id === p.id);
  return {
    ...p,
    pitch: s.pitch ?? p.pitch,
    stack: s.stack?.length ? s.stack : p.stack,
    demo: source?.demo === 'homepage' ? (s.demo ?? p.demo) : p.demo,
    findings: s.findings?.length ? s.findings : p.findings,
    shots: shotsFor(p, s.shots),
    points:
      p.id === 'syre' && syncedTests
        ? p.points.map((pt) => (pt.tag === 'Testes' ? { ...pt, text: testsPoint(syncedTests) } : pt))
        : p.points,
  };
}

export const projects: Project[] = baseProjects.map(applySynced);

/** Data da ultima atualizacao dos dados vindos do GitHub (vazia se nunca sincronizou). */
export const syncedAt = synced.generatedAt;
