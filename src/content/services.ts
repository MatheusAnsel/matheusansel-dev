// Pagina /servicos: para quem tem um negocio e quer um site ou sistema (nao para recrutador).
// Mesma regra do resto do site: casos e resultados saem de projects.ts, nada inventado.
//
// PRECOS: ficam em `prices`, logo abaixo, em reais. `to` vira faixa ("R$ 80–150"). Se um pacote
// ficar com null, aparece "R$ —" e o build avisa no log. Vale para PT e EN.

/**
 * Imagem de previa do link (WhatsApp, LinkedIn): gerada por scripts/og/build-og-servicos.cjs, que
 * mostra o preco de `landing`. Mudou titulo ou esse preco? Rode o script e suba o ?v= abaixo.
 */
export const ogImage = {
  url: 'https://matheusansel.com/og-image-servicos.png?v=1',
  alt: 'Sites e sistemas para negócios, a partir de R$ 600, com o site da oficina Parada 799',
};

/** Valor "a partir de" de cada pacote, em reais. Um lugar so, usado nas duas linguas. */
export const prices: Record<string, { from: number; to?: number } | null> = {
  landing: { from: 600 },
  'site-seo': { from: 1200 },
  sistema: { from: 3500 },
  manutencao: { from: 80, to: 150 },
};

export interface ServicePackage {
  id: string;
  name: string;
  forWho: string;
  items: string[];
  /** Sufixo do preco, ex.: "/mês" na manutencao. */
  period?: string;
  /** Observacao abaixo do preco, ex.: "ou entrada + mensalidade". */
  note?: string;
  highlight?: boolean;
}

export interface ServiceCase {
  /** id do projeto em projects.ts: a captura e o link publicado vem de la. */
  projectId: string;
  client: string;
  segment: string;
  situation: string;
  solution: string;
  result: string;
  /** Endereco do site do cliente, quando e diferente da demonstracao do projeto. */
  href?: string;
  /** true: no ar no dominio do cliente. false: pronto, mas ainda nao entregue (o link e a demonstracao). */
  live: boolean;
}

const pt = {
  meta: {
    title: 'Sites e sistemas para negócios · Matheus Ansel',
    description:
      'Sites com SEO local e sistemas de gestão sob medida para pequenos negócios no Rio de Janeiro e remoto. Casos reais: oficina mecânica, borracharia móvel e criador de conteúdo. Orçamento pelo WhatsApp.',
  },
  nav: [
    { name: 'Pacotes', href: '#pacotes' },
    { name: 'Casos', href: '#casos' },
    { name: 'Como funciona', href: '#como-funciona' },
    { name: 'Dúvidas', href: '#duvidas' },
  ],
  portfolioLink: { label: 'Portfólio', href: '/' },
  headerCta: 'Pedir orçamento',
  hero: {
    eyebrow: 'Sites e sistemas para pequenos negócios · Rio de Janeiro e remoto',
    title: 'Site que aparece no Google e sistema que organiza o seu negócio.',
    text:
      'Faço o site do seu negócio com SEO local, WhatsApp e telefone a um toque. Se precisar, também o sistema para controlar clientes, serviços e faturamento. Você fala direto com quem desenvolve, do primeiro contato à publicação.',
    cta: 'Pedir orçamento no WhatsApp',
    secondary: 'Ver casos reais',
    proof: [
      'Sistema em uso numa oficina mecânica, com mais de 20 veículos cadastrados',
      'Site com SEO local verificado no Google Search Console',
      'Domínio e hospedagem registrados no nome do cliente',
    ],
  },
  packages: {
    title: 'Pacotes',
    description:
      'Valores de partida. Depois de uma conversa sobre o que você precisa, envio uma proposta por escrito com escopo, prazo e valor.',
    from: 'a partir de',
    pending: 'R$ —',
    cta: 'Pedir orçamento',
    highlight: 'Mais pedido',
    items: [
      {
        id: 'landing',
        name: 'Página única',
        forWho: 'Para quem precisa de presença on-line rápida: uma página que explica o serviço e leva ao WhatsApp.',
        items: [
          'Uma página, feita primeiro para o celular',
          'Botão de WhatsApp e telefone com toque para ligar',
          'Domínio próprio, registrado no seu nome',
        ],
      },
      {
        id: 'site-seo',
        name: 'Site + SEO local',
        forWho: 'Oficina, barbearia, loja ou prestador de serviço que precisa ser encontrado no Google pelo bairro.',
        items: [
          'De 4 a 6 páginas, uma por serviço ou assunto',
          'Ligado à sua ficha do Google Meu Negócio',
          'Dados estruturados e área atendida para a busca local',
          'Avaliações reais do Google no site',
          'Domínio e hospedagem no seu nome',
        ],
        highlight: true,
      },
      {
        id: 'sistema',
        name: 'Sistema sob medida',
        forWho: 'Quem controla clientes, pedidos ou ordens de serviço no caderno, no WhatsApp ou em planilha. É o caso da oficina abaixo.',
        items: [
          'Levantamento do seu processo antes de escolher a tecnologia',
          'Login e perfis de acesso',
          'Cadastros de clientes, serviços e ordens',
          'Painel com faturamento e exportação para Excel',
        ],
        note: 'ou entrada + mensalidade',
      },
      {
        id: 'manutencao',
        name: 'Manutenção e hospedagem',
        forWho: 'Para quem quer o site no ar e atualizado sem lidar com a parte técnica.',
        items: [
          'Ajustes pequenos: textos, fotos, preços e horários',
          'Domínio e hospedagem acompanhados',
          'Monitoramento do site no ar',
        ],
        period: '/mês',
      },
    ] as ServicePackage[],
  },
  cases: {
    title: 'Casos reais',
    description: 'Feitos para negócios de verdade. A oficina já usa o sistema; os outros dois sites estão prontos e aguardam a entrega ao cliente.',
    labels: {
      situation: 'Situação',
      solution: 'O que fiz',
      result: 'Resultado',
      visit: 'Ver o site',
      demo: 'Ver a demonstração',
      live: 'Em produção',
      ready: 'Pronto · aguardando entrega',
    },
    items: [
      {
        projectId: 'oficina',
        client: 'Oficina Parada 799',
        segment: 'Oficina mecânica · Irajá, Rio de Janeiro',
        situation: 'A oficina não aparecia nas pesquisas e não sabia de quem era cada carro nem qual era o problema dele.',
        solution: 'Site com domínio próprio e SEO local, e um sistema de gestão com ordens de serviço, clientes, veículos e dashboard de faturamento.',
        result: 'Em uso, com mais de 20 veículos cadastrados e o site verificado no Google Search Console.',
        href: 'https://oficinaparada799.com.br',
        live: true,
      },
      {
        projectId: 'silva-pneus',
        client: 'Silva Pneus',
        segment: 'Borracharia móvel · três bases no Rio',
        live: false,
        situation: 'O dono dependia de anúncios pagos no Google para ser encontrado.',
        solution: 'Um site para as três fichas do Google Business, com os bairros de cada base, telefone com toque para ligar e WhatsApp.',
        result: 'Site pronto, com as avaliações reais do Google atualizadas todo dia e sem custo fixo de servidor.',
      },
      {
        projectId: 'jotajogadbd',
        client: 'JotaJogaDBD',
        segment: 'Criador de conteúdo · feito em colaboração com Marina Barbs',
        live: false,
        situation: 'Um streamer de Dead by Daylight queria agenda de lives, clipes e comunidade num só lugar.',
        solution: 'Site institucional com as seções na ordem do briefing e todo o conteúdo em arquivos de configuração.',
        result: 'Site pronto. O cliente vai atualizar links e imagens sem depender de programador.',
      },
    ] as ServiceCase[],
  },
  steps: {
    title: 'Como funciona',
    items: [
      { title: 'Conversa', text: 'Você conta o que o negócio precisa, pelo WhatsApp ou numa chamada.' },
      { title: 'Proposta', text: 'Escopo, prazo e valor por escrito, antes de começar.' },
      { title: 'Desenvolvimento', text: 'Você acompanha por um link de prévia e pede ajustes.' },
      { title: 'Publicação', text: 'Site no ar com domínio no seu nome e cadastrado no Google Search Console.' },
    ],
  },
  faq: {
    title: 'Dúvidas',
    items: [
      {
        q: 'O domínio e o site ficam no meu nome?',
        a: 'Sim. Domínio e hospedagem ficam registrados no seu nome: você não fica preso a mim.',
      },
      {
        q: 'Vou ter custo mensal de servidor?',
        a: 'Um site simples pode ficar em hospedagem gratuita, como o site que fiz para a Silva Pneus, e você paga só o domínio. Um sistema com banco de dados tem custo de hospedagem, que já vem calculado na proposta.',
      },
      {
        q: 'Atende fora do Rio?',
        a: 'Sim. A conversa, as prévias e a entrega podem ser todas a distância.',
      },
    ],
  },
  contact: {
    title: 'Conte o que o seu negócio precisa',
    text: 'Respondo pelo WhatsApp. Se preferir, mande um e-mail.',
    cta: 'Pedir orçamento no WhatsApp',
  },
  whatsapp: {
    ariaLabel: 'Pedir orçamento de site ou sistema pelo WhatsApp',
    message: 'Olá, Matheus! Vi a página de serviços e quero um orçamento de site/sistema para o meu negócio.',
  },
};

export type ServicesContent = typeof pt;

const en: ServicesContent = {
  meta: {
    title: 'Websites and systems for businesses · Matheus Ansel',
    description:
      'Websites with local SEO and custom management systems for small businesses in Rio de Janeiro and remotely. Real cases: an auto repair shop, a mobile tire service and a content creator. Quotes on WhatsApp.',
  },
  nav: [
    { name: 'Packages', href: '#pacotes' },
    { name: 'Cases', href: '#casos' },
    { name: 'How it works', href: '#como-funciona' },
    { name: 'FAQ', href: '#duvidas' },
  ],
  portfolioLink: { label: 'Portfolio', href: '/' },
  headerCta: 'Get a quote',
  hero: {
    eyebrow: 'Websites and systems for small businesses · Rio de Janeiro and remote',
    title: 'A website that shows up on Google and a system that organizes your business.',
    text:
      'I build your business website with local SEO, WhatsApp and tap-to-call. If you need it, I also build the system to track customers, services and revenue. You talk directly to the person who builds it, from the first message to launch.',
    cta: 'Get a quote on WhatsApp',
    secondary: 'See real cases',
    proof: [
      'System in use at an auto repair shop, tracking more than 20 vehicles',
      'Website with local SEO verified in Google Search Console',
      "Domain and hosting registered in the client's name",
    ],
  },
  packages: {
    title: 'Packages',
    description:
      'Starting prices. After a conversation about what you need, I send a written proposal with scope, timeline and price.',
    from: 'from',
    pending: 'R$ —',
    cta: 'Get a quote',
    highlight: 'Most requested',
    items: [
      {
        id: 'landing',
        name: 'Single page',
        forWho: 'For a quick online presence: one page that explains the service and leads to WhatsApp.',
        items: [
          'One page, designed for mobile first',
          'WhatsApp button and tap-to-call phone number',
          'Own domain, registered in your name',
        ],
      },
      {
        id: 'site-seo',
        name: 'Website + local SEO',
        forWho: 'Auto shops, barbershops, stores or service providers that need to be found on Google by neighborhood.',
        items: [
          '4 to 6 pages, one per service or topic',
          'Linked to your Google Business profile',
          'Structured data and service area for local search',
          'Real Google reviews on the website',
          'Domain and hosting in your name',
        ],
        highlight: true,
      },
      {
        id: 'sistema',
        name: 'Custom system',
        forWho: 'For businesses tracking customers, orders or work orders on paper, WhatsApp or spreadsheets, like the auto shop below.',
        items: [
          'Your process mapped before choosing the technology',
          'Login and access roles',
          'Customer, service and order records',
          'Dashboard with revenue and Excel export',
        ],
        note: 'or down payment + monthly fee',
      },
      {
        id: 'manutencao',
        name: 'Maintenance and hosting',
        forWho: 'For owners who want the website live and up to date without dealing with the technical side.',
        items: [
          'Small changes: text, photos, prices and opening hours',
          'Domain and hosting looked after',
          'Uptime monitoring',
        ],
        period: '/month',
      },
    ],
  },
  cases: {
    title: 'Real cases',
    description: 'Built for real businesses. The auto shop already uses the system; the other two websites are ready and awaiting delivery to the client.',
    labels: {
      situation: 'Situation',
      solution: 'What I did',
      result: 'Result',
      visit: 'Visit the website',
      demo: 'View the demo',
      live: 'In production',
      ready: 'Ready · awaiting delivery',
    },
    items: [
      {
        projectId: 'oficina',
        client: 'Oficina Parada 799',
        segment: 'Auto repair shop · Irajá, Rio de Janeiro',
        situation: 'The shop did not show up in searches and did not know whose car was whose or what was wrong with it.',
        solution: 'A website on its own domain with local SEO, and a management system with work orders, customers, vehicles and a revenue dashboard.',
        result: 'In use, tracking more than 20 vehicles, with the website verified in Google Search Console.',
        href: 'https://oficinaparada799.com.br',
        live: true,
      },
      {
        projectId: 'silva-pneus',
        client: 'Silva Pneus',
        segment: 'Mobile tire service · three bases in Rio',
        live: false,
        situation: 'The owner depended on paid Google ads to be found.',
        solution: 'One website for all three Google Business listings, with the neighborhoods of each base, tap-to-call and WhatsApp.',
        result: 'Website ready, with real Google reviews refreshed every day and no fixed server cost.',
      },
      {
        projectId: 'jotajogadbd',
        client: 'JotaJogaDBD',
        segment: 'Content creator · built together with Marina Barbs',
        live: false,
        situation: 'A Dead by Daylight streamer wanted the stream schedule, clips and community in one place.',
        solution: 'An institutional website with the sections in the order of the brief and all content in configuration files.',
        result: 'Website ready. The client will update links and images without depending on a developer.',
      },
    ],
  },
  steps: {
    title: 'How it works',
    items: [
      { title: 'Conversation', text: 'You tell me what the business needs, on WhatsApp or on a call.' },
      { title: 'Proposal', text: 'Scope, timeline and price in writing, before any work starts.' },
      { title: 'Development', text: 'You follow along on a preview link and ask for changes.' },
      { title: 'Launch', text: 'Website live on a domain in your name, registered in Google Search Console.' },
    ],
  },
  faq: {
    title: 'FAQ',
    items: [
      {
        q: 'Are the domain and website in my name?',
        a: 'Yes. The domain and hosting are registered in your name: you are not locked in with me.',
      },
      {
        q: 'Will I pay a monthly server fee?',
        a: 'A simple website can run on free hosting, like the website I built for Silva Pneus, and you only pay for the domain. A system with a database has a hosting cost, which is already included in the proposal.',
      },
      {
        q: 'Do you work outside Rio?',
        a: 'Yes. The conversation, previews and delivery can all happen remotely.',
      },
    ],
  },
  contact: {
    title: 'Tell me what your business needs',
    text: 'I answer on WhatsApp. If you prefer, send an email.',
    cta: 'Get a quote on WhatsApp',
  },
  whatsapp: {
    ariaLabel: 'Ask for a website or system quote on WhatsApp',
    message: "Hi, Matheus! I saw your services page and I'd like a quote for a website/system for my business.",
  },
};

export const servicesContent = { pt, en };

/** Pacotes ainda sem preco: o build lista no log para nao publicar sem perceber. */
export const pendingPrices = (): string[] => pt.packages.items.filter((p) => prices[p.id] == null).map((p) => p.id);

const num = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

/** "R$ 1.200" ou, com faixa, "R$ 80–150". null quando o pacote ainda nao tem preco. */
export function formatPrice(id: string): string | null {
  const p = prices[id];
  if (!p) return null;
  return `R$ ${num.format(p.from)}${p.to ? `–${num.format(p.to)}` : ''}`;
}

/** Faixa de preco nao leva "a partir de". */
export const isRange = (id: string) => Boolean(prices[id]?.to);
