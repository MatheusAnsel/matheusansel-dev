// Versao em ingles do site. Mesma regra do portugues: nada de metrica, tecnologia ou experiencia
// que nao exista nos READMEs e no LinkedIn. Cada bloco tem o mesmo formato do equivalente em pt,
// entao o TypeScript acusa se faltar algum campo.

import type {
  aboutContent,
  contactContent,
  experienceContent,
  heroContent,
  moreProjectsContent,
  compactProjectsContent,
  projectsContent,
  qualityContent,
  securityContent,
  stackContent,
  uiText,
  whatsappContent,
} from './content';
import type { Certification, Experience, workStyle } from './profile';
import type { Finding, Layer, PointTag } from './projects';
import type { QualityTool, SecurityStage } from './stack';
import type { NavLink } from './navigation';

export const developerInfoEn = {
  role: 'Systems Analyst and Full Stack Developer',
  heroIntro:
    'I build web systems from the database to the interface. One of them is in production at an auto repair shop in Rio, and the public projects have tests, CI and deployment you can check on GitHub.',
  location: 'Rio de Janeiro, RJ, Brazil (open to remote)',
  availability: 'Available for Systems Analyst, Full Stack or Back-end roles.',
};

export const aboutBulletsEn: string[] = [
  'Full stack developer, from the database to the interface.',
  'Developing for clients since 2026 and working in IT support since 2019, helping people on site and remotely with OS installs, assembly, part replacement, malware removal and slow computers and laptops.',
  'I also work with data: SQL, Python with pandas, advanced Excel with pivot tables and Power Query, and Power BI, applied in brasil-econ-dashboard.',
  "Associate degree in Systems Analysis and Development from UNISUAM (2022 to 2024). Intermediate technical English.",
];

export const workStyleEn: typeof workStyle = {
  title: 'How I work',
  items: [
    "I start from the client's real problem: requirements gathering before choosing technology.",
    'I document technical decisions and known debt in the README instead of hiding what is still pending.',
    "When I find a bug, it becomes a regression test and goes into the project's history.",
  ],
  ai:
    'I use AI as a development tool. The architecture and security decisions, the tests, the implementation and the debugging are mine.',
};

export const experienceEn: Experience[] = [
  {
    title: 'Full Stack Developer (self-employed)',
    period: 'Aug 2026 – present',
    description: 'Websites and web systems built on demand, from requirements to deployment.',
    items: [
      "An auto repair shop's system built on my own, from requirements with the owner to deployment: the shop did not show up in searches and did not know whose car was whose or what was wrong with it",
      'Customer, vehicle and work order management sold under contract and in use, with more than 20 vehicles',
      "The shop's Google profile updated and linked to a website on its own domain with local SEO",
      "Infrastructure chosen for the client's cost and registered in the client's name",
      "Website for a mobile tire service with three bases: one site for all three Google listings, with the real reviews refreshed every day",
      "Website for a streamer, built as a pair, with all content editable in configuration files",
    ],
  },
  {
    title: 'IT Support (self-employed)',
    period: 'Dec 2019 – present',
    description: 'On-site and remote support for individuals.',
    items: [
      'Diagnosis and OS installs on desktops and laptops',
      'Assembly, part replacement, malware removal and performance fixes',
      'Remote support with TeamViewer when the issue is software',
    ],
  },
];

/** Os CVs em ingles: rotulo, descricao e o PDF em ingles (gerado por scripts/cv/build_cvs.py). */
export const cvOptionsEn: Record<string, { label: string; description: string; href: string }> = {
  desenvolvedor: { label: 'Back-end / Full Stack Developer', description: 'Auto repair shop in production, Syre, ITSM and the dashboard, with stack and tests.', href: '/cv-matheus-ansel-desenvolvedor-en.pdf' },
  'analista-sistemas': { label: 'Systems Analyst', description: 'Requirements, business rules and use cases, featuring ITSM.', href: '/cv-matheus-ansel-analista-sistemas-en.pdf' },
  'analista-dados': { label: 'Data Analyst', description: 'SQL, Python, Power BI and Excel, featuring the Central Bank data project.', href: '/cv-matheus-ansel-analista-dados-en.pdf' },
  'suporte-ti': { label: 'IT Support / Help Desk', description: 'On-site and remote support since 2019 and the service desk I built.', href: '/cv-matheus-ansel-suporte-ti-en.pdf' },
};

export const educationEn = {
  title: 'Associate Degree in Systems Analysis and Development',
  institution: 'UNISUAM - Centro Universitário Augusto Motta',
  period: 'Jun 2022 – Dec 2024',
};

export const certificationsEn: Certification[] = [
  { title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'Data Science Essentials with Python', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy', year: '2026' },
  { title: 'AWS Cloud Practitioner Essentials (course)', issuer: 'Amazon Web Services', year: '2026' },
  { title: 'Programming Fundamentals with C# and .NET', issuer: 'Udemy', year: '2026' },
];

/** Prova do topo em ingles. `{tests}` e trocado pelo total somado dos projetos. */
export const heroContentEn = (tests: number): Omit<typeof heroContent, 'ctas'> & {
  ctaLabels: Record<keyof typeof heroContent.ctas, string>;
} => ({
  eyebrow: developerInfoEn.availability,
  ctaLabels: {
    projects: 'Explore projects',
    github: 'View GitHub',
    linkedin: 'LinkedIn',
    cv: 'View resumes',
  },
  proof: [
    { label: 'In production', text: 'Management system in use at a real auto repair shop, tracking more than 20 vehicles', href: '#project-oficina' },
    { label: 'Tests', text: `More than ${tests} automated tests across projects, running in CI on every push`, href: '#project-syre' },
    { label: 'Security', text: 'Rotating refresh tokens with reuse detection and per-user isolation', href: '#project-itsm' },
    { label: 'Clients', text: 'Websites and systems built for an auto repair shop, a mobile tire service and a content creator', href: '#projects' },
  ],
});

export const projectsContentEn: typeof projectsContent = {
  title: 'Projects',
  description:
    'Three were built for real clients: the auto repair shop in Irajá, already in production, and the websites for a mobile tire service and a content creator, ready and awaiting delivery. For each project I show the architecture, how I secured it and how I tested it.',
  indexLabel: 'Go to project',
  labels: {
    architecture: 'Architecture',
    engineering: 'Engineering highlights',
    repo: 'View code',
    demo: 'View live',
    privateCode: 'Private code',
    before: 'Before',
    after: 'After',
    findingsTitle: 'Findings and fixes',
    details: 'View architecture and engineering highlights',
    detailsFindings: 'View findings and fixes',
    spec: {
      title: 'Spec sheet',
      stack: 'Stack',
      tests: 'Tests',
      testsUnit: 'automated',
      code: 'Code',
      codePublic: 'Public on GitHub',
      codePrivate: 'Private',
    },
  },
};

export const compactProjectsContentEn: typeof compactProjectsContent = {
  title: 'Other projects',
  description: 'The data project, websites built for clients and projects in development.',
};

export const moreProjectsContentEn: typeof moreProjectsContent = {
  title: 'Other public repositories',
  description: 'Labs and smaller projects, with open code you can check.',
  demo: 'View live',
  repo: 'View code',
};

export const stackContentEn: typeof stackContent = {
  title: 'From the database to the screen',
  description:
    'What I use in each layer, and which project actually used each technology. Select one to see.',
  hint: 'Select a technology to see where it was used.',
  usedIn: 'Used in',
  connectsWith: 'Connects with',
};

export const securityContentEn: typeof securityContent = {
  title: 'Security you can check',
  description: 'Every protection below is in the code of a project, not just on my resume.',
  othersLabel: 'In the other projects',
  caseStudy: {
    eyebrow: 'Real case',
    title: 'Session and access in the ITSM',
    intro: 'How the ITSM protects the session and separates what each role can see:',
    items: [
      '15-minute access token kept only in memory',
      'Rotating refresh token in an httpOnly, SameSite=Strict cookie, restricted to /api/auth',
      "Refresh token stored as a hash; reusing an already used token revokes all of the user's sessions",
      'Requesters only see their own tickets, and the API answers 404, not 403, for other people’s',
      'Attachments validated by the file bytes and downloaded only through an authenticated route',
    ],
    link: { label: 'View the ITSM', href: '#project-itsm' },
  },
};

export const qualityContentEn: typeof qualityContent = {
  title: 'Tests, because a bug in production is expensive for the client',
  description: "The numbers below come from the repositories' READMEs.",
  ciLabel: 'CI pipeline',
};

export const experienceContentEn: typeof experienceContent = {
  title: 'Experience',
  description: 'I started out fixing computers in 2019. Today I build the systems.',
  detailsTitle: 'Work and education',
  certificationsTitle: 'Certifications and courses',
};

export const aboutContentEn: typeof aboutContent = { title: 'About me' };

export const contactContentEn: typeof contactContent = {
  title: 'Contact',
  description:
    'I am looking for a Systems Analyst, Full Stack or Back-end Developer role, in Rio de Janeiro or remote.',
  services: { text: 'Own a business and need a website or system?', link: 'See services and prices' },
  buttons: {
    linkedin: { label: 'LinkedIn' },
    cv: { label: 'Download CV' },
  },
  cvs: {
    title: 'Resumes',
    description: 'One version for each role. One-page PDFs.',
    download: 'Download PDF',
  },
};

export const whatsappContentEn: typeof whatsappContent = {
  contactLabel: '+55 21 98691-9858',
  message: "Hi, Matheus! I saw your portfolio and I'd like to talk.",
};

export const uiTextEn: typeof uiText = {
  newTab: ' (opens in a new tab)',
  skipToContent: 'Skip to content',
  loading: 'Loading...',
  projectOf: (n, total) => `Project ${n} of ${total}`,
  usedIn: 'Used in',
  heroProof: 'Summary of what I deliver',
  qualityHeadline: 'automated tests across projects',
  navMain: 'Main',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  contactButton: 'Contact',
  servicesLink: 'Services',
  email: 'Email',
  tags: { Segurança: 'Security', Dados: 'Data', Testes: 'Tests', Infra: 'Infra', Produto: 'Product' },
  notFound: {
    title: 'Page not found',
    text: 'This address does not exist or has moved. Go back to the portfolio to see the projects.',
    back: 'Back to home',
  },
  error: {
    title: 'Something went wrong',
    text: 'An unexpected error stopped the page from loading. Reload to try again.',
    back: 'Back to home',
  },
  language: {
    switchTo: 'Switch the site to Portuguese',
    group: 'Site language',
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
};

/** Nomes do menu em ingles, pelo href (os hrefs nao mudam). */
export const navNamesEn: Record<NavLink['href'], string> = {
  '#hero': 'Home',
  '#projects': 'Projects',
  '#stack': 'How I build',
  '#about': 'About',
  '#contact': 'Contact',
};

export const headerCvLabelEn = 'Download CV';
export const footerTextEn = { copyrightSuffix: 'All rights reserved.' };

// ---------------------------------------------------------------------------------------------
// Projetos. O texto em ingles e editorial: substitui inclusive a descricao que vem do README
// (que e em portugues). Ordem, links, tecnologias e capturas continuam vindo da sincronizacao.
// ---------------------------------------------------------------------------------------------

export interface ProjectEn {
  title?: string;
  kicker: string;
  status: string;
  pitch: string;
  layersLabel?: string;
  layers?: Layer[];
  points: { tag: PointTag; text: string }[];
  shotsCaption?: string;
  note?: string;
  result?: string;
  findings?: Finding[];
}

export const testsPointEn = (t: { total: number; backend: number; frontend: number }) =>
  `${t.total} tests: ${t.backend} on the back-end against a real PostgreSQL and ${t.frontend} on the front-end with Testing Library.`;

export const projectsEn: Record<string, ProjectEn> = {
  oficina: {
    title: 'Auto Repair Shop System',
    kicker: 'Parada 799 · real client',
    status: 'In production',
    result: 'In use at the shop, with more than 20 vehicles registered and the website verified in Google Search Console.',
    pitch:
      'The shop did not show up in searches and did not know whose car was whose or what was wrong with it. I built it on my own, from requirements gathering to deployment: a website on its own domain with local SEO and a management system with work orders, customers, vehicles and a revenue dashboard, already tracking more than 20 vehicles. The automated WhatsApp quote flow is already built but not yet switched on with Meta: for now the buttons open a chat directly with the shop.',
    layersLabel: 'System flow',
    layers: [
      { label: 'Entry', tech: ['Google', 'Instagram', 'Next.js 15 site'], note: 'Customers arrive from Google or Instagram and start the request on the website.' },
      { label: 'WhatsApp', tech: ['WhatsApp Cloud API', 'Webhook'], note: 'Built and tested, not yet switched on with Meta. HMAC signature (X-Hub-Signature-256) with timing-safe comparison and deduplication of resent messages.' },
      { label: 'Bot flow', tech: ['State machine', 'Redis (Upstash)'], note: 'Short questions about the vehicle, year, service and a photo. The logic is a pure function covered by tests.' },
      { label: 'Management', tech: ['Route Handlers', 'bcrypt', 'JWT in httpOnly cookie'], note: 'Work orders, customers, vehicles and dashboard, with its own login.' },
      { label: 'Data', tech: ['PostgreSQL (Supabase)', 'RLS', 'Migrations'], note: 'RLS on every management table. A test fails if a new table is created without RLS.' },
      { label: 'Delivery', tech: ['Render', 'Docker', 'Cloudflare R2', 'GitHub Actions'], note: "The client's version runs on Render from a private Docker image, with photos on Cloudflare R2. The public demo runs on Vercel. CI runs type checking, lint, tests and build on every push." },
    ],
    points: [
      { tag: 'Segurança', text: 'WhatsApp webhook validated by HMAC, with deduplication, because Meta resends webhooks.' },
      { tag: 'Segurança', text: 'RLS enabled on every management table, with a test that fails if a new table is created without it; session in an httpOnly cookie.' },
      { tag: 'Dados', text: 'Order total calculated on the server, soft delete to preserve financial history and revenue in the America/Sao_Paulo time zone.' },
      { tag: 'Testes', text: 'Status rules, totals, periods, CSV and RLS covered by node:test tests running in CI.' },
      { tag: 'Produto', text: 'CSV export designed for Excel in Portuguese, with protection against CSV injection.' },
    ],
    shotsCaption: 'Real screenshots of the live website.',
    note: 'The client\'s website is live at oficinaparada799.com.br. "View live" opens the demo, with fictional data; the public repository is a copy for review, separate from the delivered version.',
  },
  syre: {
    kicker: 'Financial management system',
    status: 'Live',
    pitch:
      'Financial management system built for production: customers, suppliers, inventory, sales and accounts receivable, with its own REST API and JWT authentication.',
    layersLabel: 'Architecture',
    layers: [
      { label: 'Frontend', tech: ['React 18', 'TypeScript', 'Vite', 'Recharts'], note: 'Dashboard, seven modules and API error handling.' },
      { label: 'API', tech: ['Node.js', 'Express', 'JWT', 'Rate limiting', 'Helmet', 'CORS'], note: 'routes → middleware → controllers. JWT across the whole API except login.' },
      { label: 'Database rules', tech: ['Triggers', 'Transactions'], note: 'Stock deduction and dates kept by triggers. A sale without stock is rejected.' },
      { label: 'Data', tech: ['PostgreSQL', '8 tables', 'UUID', 'SSL'], note: 'Versioned migrations and database constraints.' },
      { label: 'Delivery', tech: ['Vercel', 'Render', 'Supabase', 'GitHub Actions'], note: 'Frontend, API and database deployed independently. CI spins up PostgreSQL 16 for the tests.' },
    ],
    points: [
      { tag: 'Segurança', text: 'Mandatory JWT; identical response for unknown user and wrong password, which prevents email enumeration.' },
      { tag: 'Segurança', text: 'Rotating refresh token and access roles, with a stricter attempt limit on login.' },
      { tag: 'Dados', text: 'Sale total calculated on the server, payments never above the balance, and CPF/CNPJ validated by check digit.' },
      { tag: 'Testes', text: '290 tests: 259 on the back-end against a real PostgreSQL and 31 on the front-end with Testing Library.' },
      { tag: 'Infra', text: 'Real deployment and testing problems documented in the README, each one with the fix applied.' },
    ],
    shotsCaption: 'Real screenshots of the application, with fictional demo data.',
    note: 'On the login screen, the "Preencher com acesso demo" button signs in with a read-only account. The API runs on a free plan: the first request can take up to a minute.',
  },
  itsm: {
    kicker: 'IT service desk and asset management',
    status: 'Live',
    pitch:
      'Web system to log, track and resolve IT support tickets, manage the equipment inventory and measure service by SLA, with a management dashboard and an audit trail.',
    layersLabel: 'Architecture',
    layers: [
      { label: 'Frontend', tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Recharts'], note: 'Management dashboard, ticket queue and different screens for requester, agent, manager and administrator.' },
      { label: 'API', tech: ['NestJS', 'class-validator', 'Zod', 'Helmet', 'Rate limiting', 'Swagger'], note: 'Each module has a controller, service, DTOs and repository. Status and SLA are pure functions, testable without a database.' },
      { label: 'Session', tech: ['In-memory access token', 'Rotating refresh token', 'httpOnly cookie'], note: "Refresh token stored as a hash; reusing an already used token revokes all of the user's sessions." },
      { label: 'Data', tech: ['PostgreSQL 16', 'Prisma', 'Migrations'], note: 'Prisma repositories in production and in-memory repositories in tests.' },
      { label: 'Delivery', tech: ['Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render'], note: 'CI runs types, lint, tests, migrations, e2e, build and npm audit, and builds the Docker images.' },
    ],
    points: [
      { tag: 'Segurança', text: "Requesters only see their own tickets, and the API answers 404, not 403, so it does not reveal that other people's tickets exist." },
      { tag: 'Segurança', text: 'Attachments validated by the file bytes, saved with a random name and downloaded only through an authenticated route.' },
      { tag: 'Dados', text: 'First-response and resolution SLA by priority, paused while the ticket waits for the user, and optimistic locking (409) against concurrent edits.' },
      { tag: 'Testes', text: 'Over 190 unit tests in the API, about 80 in the frontend, 27 integration tests against a real PostgreSQL 16 and 9 browser tests with Playwright.' },
      { tag: 'Infra', text: 'JSON logs with requestId, /api/health with the running commit and a demo check after every deploy.' },
    ],
    shotsCaption: 'Real screenshots of the demo, with fictional data.',
    note: 'The login screen has buttons to sign in as manager, agent or requester. The API runs on a free plan and sleeps when idle: the first request can take about a minute.',
  },
  'brasil-econ': {
    kicker: 'Real data from the Central Bank of Brazil',
    status: 'Live',
    pitch:
      "Dashboard of Brazil's economic indicators. An ETL collects historical series from the Central Bank and stores them in PostgreSQL, and a Node.js and TypeScript API serves them to a Next.js front-end showing the Selic rate, inflation, real interest rate and exchange rate.",
    layersLabel: 'Data flow',
    layers: [
      { label: 'Source', tech: ['Central Bank of Brazil (SGS)'], note: 'Target and daily Selic, monthly and 12-month IPCA and the PTAX dollar rate, since 2005.' },
      { label: 'ETL', tech: ['Node.js', 'TypeScript', 'Upsert'], note: 'Idempotent and incremental (reprocesses the last 60 days), with retries and every run logged in etl_runs.' },
      { label: 'Data', tech: ['PostgreSQL', 'Drizzle', 'Migrations'], note: 'Primary key on (series_id, date): running the ETL again never duplicates anything.' },
      { label: 'API', tech: ['Fastify', 'Zod', 'OpenAPI 3.1', 'Helmet', 'Rate limiting'], note: 'The Zod schemas that validate requests also generate the documentation.' },
      { label: 'Cache', tech: ['Redis'], note: 'The key carries the version of the last ETL run: new data invalidates the cache without deleting anything. If Redis is down, the response comes from the database.' },
      { label: 'Delivery', tech: ['Next.js', 'Recharts', 'Docker Compose', 'GitHub Actions', 'Vercel', 'Render', 'Supabase'] },
    ],
    points: [
      { tag: 'Dados', text: 'Real interest rate using the Fisher equation and Pearson correlation between Selic and IPCA with a 0 to 24 month lag.' },
      { tag: 'Dados', text: 'A series that fails does not stop the others, and the run is logged with an error status.' },
      { tag: 'Testes', text: '96 Vitest tests against real PostgreSQL and Redis; CI fails if coverage drops below the required minimum.' },
      { tag: 'Infra', text: 'CI brings up the whole stack in Docker and runs a smoke test, including a cache MISS followed by a HIT.' },
      { tag: 'Segurança', text: 'Public API without login, limited to 120 requests per minute per IP, with CORS locked down in production.' },
    ],
    shotsCaption: 'Real screenshots of the demo, with Central Bank data.',
    note: 'The API runs on a free plan and sleeps when idle: the first request can take up to a minute.',
  },
  jotajogadbd: {
    kicker: 'Content creator website · real client',
    status: 'Ready · awaiting delivery',
    pitch:
      'Institutional website built for a Dead by Daylight streamer, together with Marina Barbs. It is ready and awaiting delivery to the client. All content lives in configuration files, so he can update links and images without depending on a developer.',
    layersLabel: 'Architecture',
    layers: [
      { label: 'Editable content', tech: ['/config', 'socials.ts', 'site.ts'], note: 'Links, texts, stats, schedule and clips isolated in configuration files.' },
      { label: 'Sections', tech: ['React 18', 'TypeScript', 'Tailwind CSS'], note: 'One section per file: Hero, Stats, About, Content, Clips, Schedule, Community and Support.' },
      { label: 'Framework', tech: ['Next.js 15', 'App Router', 'Server Components'], note: 'SEO with sitemap and robots.' },
      { label: 'Motion', tech: ['Framer Motion'], note: 'Scroll reveals, 3D hover and a loading screen.' },
      { label: 'Delivery', tech: ['Vercel'] },
    ],
    points: [
      { tag: 'Produto', text: 'Architecture designed for whoever maintains it: no link or text is hard-coded inside the components.' },
      { tag: 'Produto', text: "Sections built in the order of the client's brief." },
    ],
    shotsCaption: 'Real screenshots of the demo.',
  },
  'silva-pneus': {
    kicker: 'Mobile tire service · real client',
    status: 'Ready · awaiting delivery · private code',
    pitch:
      'Website for a mobile tire service with three bases in Rio (Parada de Lucas, Padre Miguel and Barra da Tijuca). The owner depended on paid Google ads to be found; the site was built to serve all three Google Business listings, lists the neighborhoods each base covers and shows the real reviews, refreshed every day. It is ready and awaiting delivery to the client.',
    layersLabel: 'Architecture',
    layers: [
      { label: 'Content', tech: ['lib/dados.ts'], note: 'Phone, hours, services, bases, neighborhoods, photos and FAQ in a single file, separate from the layout.' },
      { label: 'Website', tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'], note: 'Static export: only HTML, CSS and JS, no server and no database.' },
      { label: 'Reviews', tech: ['Google Places API'], note: 'Fetched at build time. The key stays on the build server and never reaches the visitor; if Google fails, the reviews saved in the code are used.' },
      { label: 'Delivery', tech: ['GitHub Actions', 'Cloudflare Pages', 'Vercel'], note: "A daily workflow triggers a new build to refresh the reviews. The demo runs on Vercel; final hosting will be on Cloudflare Pages, in the client's name." },
    ],
    points: [
      { tag: 'Produto', text: 'Large tap-to-call phone number, WhatsApp button and a fixed bar at the bottom on mobile, because whoever looks for a tire service has a flat tire.' },
      { tag: 'Produto', text: 'Real photos of jobs, with third-party faces and license plates blurred.' },
      { tag: 'Dados', text: 'AutoRepair structured data, service area and the neighborhoods of each base for local search.' },
      { tag: 'Infra', text: 'Static site with no fixed server cost, self-hosted font and no calls to Google Fonts.' },
    ],
    shotsCaption: 'Real screenshot of the demo.',
  },
  ecanbuy: {
    kicker: 'Headless dropshipping store · in development',
    status: 'In development · private code',
    pitch:
      'Front-end of a dropshipping store integrated with Shopify through the Storefront API: catalog, cart, coupons and checkout come from Shopify, and DropshipBot imports the products and fulfills the orders.',
    layersLabel: 'Purchase flow',
    layers: [
      { label: 'Customer', tech: ['Next.js 16', 'React 19', 'Tailwind CSS 4'], note: 'Catalog, product page by handle, cart and coupon.' },
      { label: 'Server', tech: ['Server Components', 'Server Actions'], note: 'Server Action inputs validated, generic errors for the client and security headers.' },
      { label: 'Shopify', tech: ['Storefront API (GraphQL)'], note: 'Cart persisted in Shopify and coupons validated by it.' },
      { label: 'Checkout', tech: ['Shopify-hosted checkout'] },
      { label: 'Fulfillment', tech: ['DropshipBot'], note: 'Product import and order forwarding to suppliers.' },
    ],
    points: [
      { tag: 'Segurança', text: 'Inputs validated in the Server Actions, security headers and dependencies with no known vulnerabilities in npm audit.' },
      { tag: 'Produto', text: 'Demo mode with a local catalog, to build the interface without Shopify configured.' },
    ],
    shotsCaption: 'Preview of the store in development, in demo mode. The code is not public.',
  },
  barbearia: {
    title: 'Barbearia do Barbio',
    kicker: 'Local SEO website · in development',
    status: 'In development · private code',
    pitch:
      'Website for a barbershop in Brás de Pina, in the North Zone of Rio, built to be found on Google by people in Penha and Vila da Penha. One page per service, with price and duration, and every "Book" button opens Trinks, the booking tool the barbershop already uses, right on the chosen service. Not live yet: the domain, opening hours and photos still need to be settled with the owner.',
    layersLabel: 'Architecture',
    layers: [
      { label: 'Content', tech: ['src/data/site.ts'], note: 'Address, opening hours, services, prices and FAQ in a single file, separate from the layout.' },
      { label: 'Website', tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS'], note: 'Static export: only HTML, CSS and JS, no server and no database.' },
      { label: 'Local SEO', tech: ['JSON-LD', 'sitemap.xml'], note: 'BarberShop, Service, FAQPage and BreadcrumbList; title and description with the neighborhood on every page.' },
      { label: 'Booking', tech: ['Trinks'], note: 'Each service stores its Trinks code; the button opens the schedule already on that service.' },
      { label: 'Delivery', tech: ['Cloudflare Pages'], note: "Ready for free hosting, with the domain in the client's name." },
    ],
    points: [
      { tag: 'Produto', text: 'Booking stays on Trinks, which the barbershop already uses: the site takes the client to the right service without creating a second schedule.' },
      { tag: 'Produto', text: 'One page per service, with price, duration and a direct booking link.' },
      { tag: 'Dados', text: 'Opening hours only go into the structured data after the owner confirms them, so Google does not show wrong information.' },
      { tag: 'Infra', text: 'Static website with no fixed server cost and self-hosted fonts.' },
    ],
    shotsCaption: 'Screenshot of the current version of the website, not published yet. The code is not public.',
  },
};

/** Cartoes de "Outros repositorios" em ingles, pelo id (os descobertos sem traducao ficam em pt). */
export const moreProjectsEn: Record<string, { pitch: string; status?: string }> = {
  'agendamento-api': {
    pitch:
      "Multi-tenant scheduling backend, built to be consumed by several front-end sites (landing pages, company websites, stores) through an HTTP API. Each business owner sets the available dates and times, and the front-end only queries the API to show and create bookings.",
  },
};

/** Status padrao dos repositorios descobertos. */
export const discoveredStatusEn: Record<string, string> = {
  'Repositório público': 'Public repository',
  'Projeto acadêmico': 'Academic project',
};

/**
 * Texto alternativo das capturas em ingles, pelo texto em portugues. Captura nova vinda do README
 * sem entrada aqui continua com o texto original (melhor do que um alt errado).
 */
export const altEn: Record<string, string> = {
  // src/assets
  'Topo do site no desktop': 'Top of the website on desktop',
  'Site da oficina com o botão de orçamento pelo WhatsApp': 'Auto repair shop website with the WhatsApp quote button',
  'Seção do site em que o cliente escolhe o que está acontecendo com o carro': 'Website section where the customer chooses what is happening with the car',
  'Dashboard do Syre com indicadores e gráfico de vendas': 'Syre dashboard with indicators and a sales chart',
  'Listagem de vendas do Syre por status': 'Syre sales list by status',
  'Painel gerencial do ITSM com chamados em aberto, cumprimento de SLA e volume diário': 'ITSM management dashboard with open tickets, SLA compliance and daily volume',
  'Fila de chamados do ITSM com filtros, busca e indicador de SLA': 'ITSM ticket queue with filters, search and SLA indicator',
  'Manchete com a Selic, o IPCA em 12 meses e o juro real atuais, e o gráfico de Selic e IPCA': 'Headline with the current Selic, 12-month IPCA and real interest rate, and the Selic and IPCA chart',
  'Gráfico de juro real e início do gráfico de dólar e Selic': 'Real interest rate chart and the start of the dollar and Selic chart',
  'Início do site JotaJogaDBD, com título em laranja sobre fundo preto, botões Assistir Agora e Entrar no Discord e o streamer à direita':
    'JotaJogaDBD website home, with an orange title on a black background, Watch Now and Join Discord buttons and the streamer on the right',
  'Seção Agenda de Lives do site JotaJogaDBD, com seis cartões de dias da semana e horário das 18h': 'Stream schedule section of the JotaJogaDBD website, with six weekday cards at 6 PM',
  'Página inicial da EcanBuy com chamada Vista o seu ritmo e um tênis ilustrado ao fundo': 'EcanBuy home page with a headline and an illustrated sneaker in the background',
  'Listagem de produtos da EcanBuy com filtros por categoria e cartões com preço': 'EcanBuy product list with category filters and priced cards',
  'Topo do site da Barbearia do Barbio, com os serviços mais pedidos e os preços': 'Top of the Barbearia do Barbio website, with the most requested services and prices',
  // README dos projetos e do perfil (sincronizados)
  'Página inicial do site da oficina com o botão de orçamento pelo WhatsApp': 'Auto repair shop home page with the WhatsApp quote button',
  'Seção de serviços: o cliente escolhe o problema e o WhatsApp abre com o serviço indicado': 'Services section: the customer picks the problem and WhatsApp opens with that service',
  'Dashboard com KPIs, vendas dos últimos 6 meses e produtos mais vendidos': 'Dashboard with KPIs, sales for the last 6 months and best-selling products',
  'Contas a receber com filtros por status e recebimento parcial': 'Accounts receivable with status filters and partial payment',
  'Seção inicial com título, chamadas para a live e para o Discord': 'Opening section with the title and calls to the stream and Discord',
  'Seção de reações do streamer': "Streamer's reactions section",
  'Captura de tela de ITSM: Sistema de Gestão de Chamados e Ativos de TI: Painel': 'ITSM screenshot: dashboard',
  'Captura de tela de ITSM: Sistema de Gestão de Chamados e Ativos de TI: Fila de chamados': 'ITSM screenshot: ticket queue',
  'Manchete com os números atuais e o gráfico de Selic e IPCA em 12 meses': 'Headline with current figures and the Selic and 12-month IPCA chart',
  'Juro real e o início do gráfico de dólar e Selic': 'Real interest rate and the start of the dollar and Selic chart',
  'Página inicial com banner e chamada para a coleção': 'Home page with a banner and a call to the collection',
  'Catálogo com filtros por categoria e ordenação': 'Catalog with category filters and sorting',
  'Dashboard do Syre com vendas dos últimos 6 meses': 'Syre dashboard with sales for the last 6 months',
  'Painel gerencial do ITSM com SLA e volume de chamados': 'ITSM management dashboard with SLA and ticket volume',
  'Dashboard com Selic, IPCA e juro real': 'Dashboard with Selic, IPCA and real interest rate',
  'Página inicial da loja Ecanbuy': 'Ecanbuy store home page',
  'Página inicial do site do JotaJogaDBD': 'JotaJogaDBD website home page',
  'Captura de tela de Agendamento API: Escolha do serviço': 'Scheduling API screenshot: choosing the service',
  'Profissional, dia, horário e dados': 'Professional, day, time and details',
};

// ---------------------------------------------------------------------------------------------
// Stack, seguranca e testes.
// ---------------------------------------------------------------------------------------------

export const stackLayersEn: Record<string, { label: string; caption: string }> = {
  frontend: { label: 'Frontend', caption: 'Responsive, typed and accessible interfaces' },
  apis: { label: 'APIs', caption: 'Layered back-end with a clear contract' },
  dados: { label: 'Data', caption: 'Relational modeling, database rules and migrations' },
  seguranca: { label: 'Security', caption: 'Layers of protection, from the edge to the database' },
  infra: { label: 'Infrastructure', caption: 'From commit to deploy' },
};

export const stackNodesEn: Record<string, { label?: string; note?: string }> = {
  nextjs: { note: 'App Router, Server Components and Server Actions' },
  nestjs: { note: 'Modules with controller, service, DTOs and repository' },
  rest: { label: 'REST APIs' },
  openapi: { note: 'Documentation with Swagger UI' },
  jwt: { note: 'Rotating refresh token in Syre and the ITSM' },
  redis: { note: 'Bot conversation state in the repair shop system and versioned cache in brasil-econ-dashboard' },
  refresh: { label: 'Rotating refresh token', note: "In the ITSM, reusing a token revokes all sessions" },
  perfis: { label: 'Access roles', note: 'Each role sees and does only what it should' },
  rls: { note: 'Row Level Security in PostgreSQL' },
  hmac: { note: 'Webhook validation' },
};

export const securityStagesEn: SecurityStage[] = [
  {
    id: 'borda',
    title: 'Edge',
    items: [
      { concept: 'Attempt limit, stricter on login', where: 'Syre' },
      { concept: 'Limit of 120 requests per minute per IP', where: 'brasil-econ' },
    ],
  },
  {
    id: 'identidade',
    title: 'Identity and session',
    items: [
      { concept: 'Rotating refresh token stored as a hash; reuse revokes all sessions', where: 'ITSM' },
      { concept: 'Rotating refresh token and access roles', where: 'Syre' },
      { concept: 'Identical response for unknown user and wrong password', where: 'Syre' },
    ],
  },
  {
    id: 'entrada',
    title: 'Input integrity',
    items: [
      { concept: 'Webhook validated by HMAC, with timing-safe comparison and deduplication', where: 'Repair shop' },
      { concept: 'Attachments validated by the file bytes, not the extension', where: 'ITSM' },
      { concept: 'CPF and CNPJ validated by check digit', where: 'Syre' },
    ],
  },
  {
    id: 'acesso',
    title: 'Data access',
    items: [
      { concept: 'RLS on every table, with a test that blocks tables without RLS', where: 'Repair shop' },
      { concept: "Requesters only see their own tickets (404, not 403, for other people's)", where: 'ITSM' },
      { concept: 'Optimistic locking against concurrent edits', where: 'ITSM' },
    ],
  },
];

export const qualityPartsEn = ['in Syre (Vitest + Supertest + RTL)', 'in ITSM (Jest, Supertest, RTL & Playwright)', 'in brasil-econ-dashboard (Vitest against real PostgreSQL & Redis)'];
export const qualitySourceEn = "Syre, according to the repository's README";

export const qualityToolsEn: QualityTool[] = [
  { name: 'Vitest', what: 'Unit and integration tests', where: 'Syre, brasil-econ-dashboard and this portfolio' },
  { name: 'Jest', what: 'API unit and service tests', where: 'ITSM' },
  { name: 'Supertest', what: 'API HTTP tests', where: 'Syre and ITSM' },
  { name: 'Playwright', what: 'Full flows tested in a real browser', where: 'ITSM' },
  { name: 'React Testing Library', what: 'Interface tested the way the user uses it', where: 'Syre and this portfolio' },
  { name: 'node:test', what: "Node's native runner, with no external framework", where: 'Repair shop' },
  { name: 'Real PostgreSQL in tests', what: 'SQL, triggers, transactions and constraints checked in the database, not mocked', where: 'Syre, ITSM and brasil-econ-dashboard' },
  { name: 'GitHub Actions', what: 'Types, tests and build on every push and pull request', where: 'Syre, repair shop, ITSM and brasil-econ-dashboard' },
];

export const ciStepsEn = ['Push', 'Types', 'Tests', 'Build'];
