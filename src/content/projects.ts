import syreDashboard from '@/assets/projects/syre-dashboard.webp';
import syreVendas from '@/assets/projects/syre-vendas.webp';
import oficinaSite from '@/assets/projects/oficina-site.webp';
import oficinaServicos from '@/assets/projects/oficina-servicos.webp';
import itsmPainel from '@/assets/projects/itsm-painel.webp';
import itsmChamados from '@/assets/projects/itsm-chamados.webp';
import econSelic from '@/assets/projects/brasil-econ-selic.webp';
import econJuro from '@/assets/projects/brasil-econ-juro.webp';
import barbioPreview from '@/assets/projects/barbio-preview.webp';
import jotaHero from '@/assets/projects/jotajogadbd-hero.webp';
import jotaAgenda from '@/assets/projects/jotajogadbd-agenda.webp';
import ecanbuyHome from '@/assets/projects/ecanbuy-home.webp';
import ecanbuyProdutos from '@/assets/projects/ecanbuy-produtos.webp';
import { profileFeatured, synced, syncedTests, testsPoint } from './synced';
import { syncSources } from './sync';
import type { DiscoveredProject, SyncedShot } from '@/lib/readmeSync';
import { discovered } from './synced';

// Fonte: README de cada repositorio (a Barbearia e privada: README do repo barbearia-entrega).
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
  /** Trecho da nota que vira link (ex.: o dominio do site do cliente em producao). */
  noteLink?: { text: string; href: string };
  /** Resultado concreto em destaque acima do resumo (so quando ha evidencia publicada). */
  result?: string;
}

const baseProjects: Project[] = [
  {
    id: 'oficina',
    title: 'Sistema para Oficina Mecânica',
    kicker: 'Parada 799 · cliente real',
    status: 'Em produção',
    result: 'Em uso pela oficina, com mais de 20 veículos cadastrados e o site verificado no Google Search Console.',
    pitch:
      'A oficina não aparecia nas pesquisas e não sabia de quem era cada carro nem qual era o problema dele. Fiz sozinho, do levantamento de requisitos ao deploy: site com domínio próprio e SEO local, e um sistema de gestão com ordens de serviço, clientes, veículos e dashboard de faturamento, já com mais de 20 veículos cadastrados. O fluxo de orçamento automático pelo WhatsApp já está implementado, mas ainda não foi ativado com a Meta: por enquanto os botões abrem a conversa direto com a oficina.',
    layersLabel: 'Fluxo do sistema',
    layers: [
      { label: 'Entrada', tech: ['Google', 'Instagram', 'Site Next.js 15'], note: 'O cliente chega pelo Google ou Instagram e começa o pedido pelo site.' },
      { label: 'WhatsApp', tech: ['WhatsApp Cloud API', 'Webhook'], note: 'Implementado e testado, ainda não ativado com a Meta. Assinatura HMAC (X-Hub-Signature-256) com comparação timing-safe e deduplicação de mensagens reenviadas.' },
      { label: 'Fluxo do bot', tech: ['Máquina de estados', 'Redis (Upstash)'], note: 'Perguntas objetivas sobre veículo, ano, serviço e foto. A regra é uma função pura, coberta por testes.' },
      { label: 'Gestão', tech: ['Route Handlers', 'bcrypt', 'JWT em cookie httpOnly'], note: 'Ordens de serviço, clientes, veículos e dashboard, com login próprio.' },
      { label: 'Dados', tech: ['PostgreSQL (Supabase)', 'RLS', 'Migrations'], note: 'RLS em todas as tabelas da gestão. Um teste falha se uma tabela nova for criada sem RLS.' },
      { label: 'Entrega', tech: ['Render', 'Docker', 'Cloudflare R2', 'GitHub Actions'], note: 'A versão do cliente roda no Render a partir de uma imagem Docker privada, com as fotos no Cloudflare R2. A demo pública fica na Vercel. O CI roda checagem de tipos, lint, testes e build a cada push.' },
    ],
    points: [
      { tag: 'Segurança', text: 'Webhook do WhatsApp validado por HMAC, com deduplicação, porque a Meta reenvia webhooks.' },
      { tag: 'Segurança', text: 'RLS ligado em todas as tabelas da gestão, com um teste que falha se uma tabela nova for criada sem RLS; sessão em cookie httpOnly.' },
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
    note: 'O site do cliente está no ar em oficinaparada799.com.br. O link "Ver publicado" abre a demonstração, com dados fictícios; o repositório público é uma cópia para avaliação, separada da versão entregue.',
    noteLink: { text: 'oficinaparada799.com.br', href: 'https://oficinaparada799.com.br' },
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
      { tag: 'Segurança', text: 'Refresh token rotativo e perfis de acesso, com limite de tentativas mais restrito no login.' },
      { tag: 'Dados', text: 'Total da venda calculado no servidor, recebimento nunca acima do saldo e CPF/CNPJ validados por dígito verificador.' },
      { tag: 'Testes', text: '290 testes: 259 no back-end contra PostgreSQL real e 31 no front-end com Testing Library.' },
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
    note: 'Na tela de login, o botão "Preencher com acesso demo" entra com uma conta somente leitura. A API fica em plano gratuito: o primeiro acesso pode levar até um minuto.',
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
      { tag: 'Testes', text: '96 testes com Vitest contra PostgreSQL e Redis reais; o CI falha se a cobertura cair abaixo do mínimo exigido.' },
      { tag: 'Infra', text: 'O CI sobe a stack inteira em Docker e faz um teste de fumaça, incluindo uma resposta MISS e depois HIT no cache.' },
      { tag: 'Segurança', text: 'API pública sem login, com limite de 120 requisições por minuto por IP e CORS fechado em produção.' },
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
    status: 'Pronto · aguardando entrega',
    pitch:
      'Site institucional feito para um streamer de Dead by Daylight, em colaboração com Marina Barbs. Está pronto e aguarda a entrega ao cliente. Todo o conteúdo fica em arquivos de configuração, para ele atualizar links e imagens sem depender de programador.',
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
    shotsCaption: 'Capturas reais da demonstração.',
    repo: 'https://github.com/MatheusAnsel/streamer-landing-page',
    demo: 'https://streamer-landing-page-sigma.vercel.app',
  },
  {
    id: 'silva-pneus',
    title: 'Silva Pneus',
    kicker: 'Borracharia móvel · cliente real',
    status: 'Pronto · aguardando entrega · código não público',
    pitch:
      'Site de uma borracharia móvel com três bases no Rio (Parada de Lucas, Padre Miguel e Barra da Tijuca). O dono dependia de anúncios pagos no Google para ser encontrado; o site foi feito para atender as três fichas do Google Business, lista os bairros de cada base e mostra as avaliações reais, atualizadas todo dia. Está pronto e aguarda a entrega ao cliente.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Conteúdo', tech: ['lib/dados.ts'], note: 'Telefone, horário, serviços, bases, bairros, fotos e perguntas num único arquivo, separado do layout.' },
      { label: 'Site', tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'], note: 'Exportação estática: só HTML, CSS e JS, sem servidor e sem banco.' },
      { label: 'Avaliações', tech: ['Google Places API'], note: 'Buscadas durante o build. A chave fica no servidor de build e não chega ao visitante; se o Google falhar, entram as avaliações salvas no código.' },
      { label: 'Entrega', tech: ['GitHub Actions', 'Cloudflare Pages', 'Vercel'], note: 'Um workflow diário dispara um novo build para atualizar as avaliações. A demonstração fica na Vercel; a hospedagem final será no Cloudflare Pages, no nome do cliente.' },
    ],
    points: [
      { tag: 'Produto', text: 'Telefone grande com toque para ligar, botão de WhatsApp e barra fixa no rodapé do celular, porque quem procura borracharia está com o pneu furado.' },
      { tag: 'Produto', text: 'Fotos reais de atendimentos, com rostos de terceiros e placas desfocados.' },
      { tag: 'Dados', text: 'Dados estruturados do tipo AutoRepair, área atendida e os bairros de cada base para a busca local.' },
      { tag: 'Infra', text: 'Site estático sem custo fixo de servidor, com fonte auto-hospedada e sem chamadas ao Google Fonts.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Google Places API'],
    shotKind: 'single',
    // Repositorio do cliente e privado: sem link de codigo e fora da sincronizacao (sync.ts).
    // A captura fica em public/shots, que a sincronizacao nao apaga.
    shots: [{ src: '/shots/silva-pneus-1-3a3a6c03.jpg', alt: 'Topo do site no desktop', width: 1440, height: 860 }],
    shotsCaption: 'Captura real da demonstração.',
    demo: 'https://borrachariasilva.vercel.app',
  },
  {
    id: 'ecanbuy',
    title: 'EcanBuy',
    kicker: 'Loja de dropshipping headless · em desenvolvimento',
    status: 'Em desenvolvimento · código não público',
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
    shotsCaption: 'Prévia da loja em desenvolvimento, em modo demonstração. O código não é público.',
  },
  {
    id: 'barbearia',
    title: 'Barbearia do Barbio',
    kicker: 'Site com SEO local · em desenvolvimento',
    status: 'Em desenvolvimento · código não público',
    pitch:
      'Site institucional para uma barbearia em Brás de Pina, na Zona Norte do Rio, feito para ser encontrado no Google por quem está na Penha e na Vila da Penha. Uma página por serviço, com preço e duração, e cada botão "Agendar" abre o Trinks, a agenda que a barbearia já usa, direto no serviço escolhido. Ainda não está no ar: falta fechar domínio, horário e fotos com o dono.',
    layersLabel: 'Arquitetura',
    layers: [
      { label: 'Conteúdo', tech: ['src/data/site.ts'], note: 'Endereço, horário, serviços, preços e perguntas frequentes num único arquivo, separado do layout.' },
      { label: 'Site', tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS'], note: 'Exportação estática: só HTML, CSS e JS, sem servidor e sem banco.' },
      { label: 'SEO local', tech: ['JSON-LD', 'sitemap.xml'], note: 'BarberShop, Service, FAQPage e BreadcrumbList; título e descrição com o bairro em cada página.' },
      { label: 'Agendamento', tech: ['Trinks'], note: 'Cada serviço guarda o código do Trinks; o botão abre a agenda já no serviço.' },
      { label: 'Entrega', tech: ['Cloudflare Pages'], note: 'Preparado para hospedagem gratuita, com o domínio no nome do cliente.' },
    ],
    points: [
      { tag: 'Produto', text: 'O agendamento continua no Trinks, que a barbearia já usa: o site leva o cliente ao serviço certo sem criar uma segunda agenda.' },
      { tag: 'Produto', text: 'Uma página por serviço, com preço, duração e link direto para agendar.' },
      { tag: 'Dados', text: 'O horário só entra nos dados estruturados depois de confirmado com o dono, para o Google não mostrar informação errada.' },
      { tag: 'Infra', text: 'Site estático sem custo fixo de servidor, com fontes auto-hospedadas.' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Trinks'],
    shotKind: 'single',
    shots: [{ src: barbioPreview, alt: 'Topo do site da Barbearia do Barbio, com os serviços mais pedidos e os preços', width: 1200, height: 585 }],
    shotsCaption: 'Captura da versão atual do site, ainda não publicada. O código não é público.',
  },
];

/**
 * Aplica por cima do texto escrito aqui o que foi sincronizado do GitHub. Sem dado sincronizado,
 * vale o que esta acima. Arquitetura, pontos de engenharia e status continuam sendo editoriais.
 *
 * - README do perfil (vitrine "Projetos em destaque"): ordem, titulo, descricao e tecnologias.
 * - README do projeto: demo, contagem de testes (Syre), capturas de tela e,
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
  const tests = syncedTests; // copia local: o TypeScript estreita o tipo dentro do map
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
      p.id === 'syre' && tests
        ? p.points.map((pt) => (pt.tag === 'Testes' ? { ...pt, text: testsPoint(tests) } : pt))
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

/**
 * Repositorios com cartao simples em "Outros repositorios", com texto escrito aqui em vez do README.
 * Todo cartao daqui linka o repositorio no GitHub, entao so entra repositorio PUBLICO.
 * (O Telecall/ConnectCall saiu em 19/11/2026: o repositorio ficou privado e o link dava 404.)
 */
export const staticRepos: DiscoveredProject[] = [];

/** Cartoes de "Outros repositorios": os descobertos no GitHub e, depois, os de `staticRepos`. */
export const moreProjects: DiscoveredProject[] = [...discovered, ...staticRepos];
