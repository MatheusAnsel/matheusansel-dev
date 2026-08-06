# Refactor do Portfólio — Conversão para Recrutadores

Reposicionamento completo do portfólio para maximizar conversão em entrevistas nas vagas-alvo (Junior Full Stack, Backend Jr, Frontend Jr, e Suporte de TI/Service Desk), com prioridade 80% desenvolvimento / 20% suporte.

## Direção visual

- **Tema:** All black premium, inspirado em Apple / C6 Bank. Somente dark.
- **Paleta:** fundo `#0A0A0A`, superfícies `#111`, bordas `hsl(0 0% 14%)`, texto `#FAFAFA`, mudo `#8A8A8A`, accent branco puro (sem roxo). Remover o roxo atual do design system.
- **Tipografia:** manter Space Grotesk (display) + Inter (body), tracking apertado, hierarquia forte.
- **Motion:** Framer Motion apenas para fade/slide sutis (150–300ms) na entrada de seções. Sem parallax, sem partículas, sem grid animado.
- **Remover:** `grid-bg`, gradientes roxos, `glow-shadow`, `elegant-shadow`, `text-gradient` roxo, chip "MA", qualquer barra de skill / círculo de progresso / estatística falsa.

## Estrutura da Home (nova ordem, foco em 30s)

1. **Hero** — Nome, título ("Junior Full Stack Developer · IT Support"), 1 frase de posicionamento, 4 CTAs: Projetos, GitHub, LinkedIn, Download CV.
2. **About** — 3 bullets curtos (ADS graduado, foco em backend/full stack, background em suporte de TI). Sem parágrafos longos.
3. **Skills** — Grid por categoria (Frontend / Backend / Database / Tools / Infra). Chips minimalistas com ícone de marca. Sem níveis, sem barras.
4. **Featured Projects** — 1 projeto em destaque (layout largo com imagem, descrição, features, stack, arquitetura, desafios, GitHub, Live Demo) + grid dos demais projetos no mesmo padrão rico.
5. **Projects & Practical Experience** (renomear "Trajetória") — Cards por área prática: Web Apps, REST APIs, DB, Git, Docker, Projetos independentes, Suporte TI (Windows, Linux, Redes). Sem sugerir experiência comercial.
6. **GitHub** — Manter fetch da API; exibir pinned/top repos, linguagens, estrelas, atividade recente.
7. **Stats** — Faixa compacta: repositórios, commits (via events), linguagens, projetos.
8. **Contact** — GitHub, LinkedIn, e-mail (com botão "copiar"), formulário simples (nome, e-mail, mensagem, validado com zod, sem backend — abre `mailto:` com corpo pré-preenchido).
9. **Footer** — minimal.

## Conteúdo (via `src/Hell/`)

- Atualizar `developer.ts`:
  - `role`: "Junior Full Stack Developer · IT Support"
  - Skills reorganizadas nas 5 categorias pedidas (Frontend, Backend, Database, Tools, Infrastructure). Adicionar HTML, CSS, SQL Server, Windows, Linux, TCP/IP. Remover NestJS/Django/FastAPI/Flask/C#/.NET/Redis/Prisma que não estão na lista solicitada.
  - Novo array `featuredProject` + `projects` com campos: `image`, `description`, `features[]`, `stack[]`, `architecture`, `challenges`, `github`, `demo`.
  - Renomear `trajetoria` → `practicalExperience` com blocos: Web Apps, REST APIs, DB, Git, Docker, Projetos independentes, Suporte TI.
  - Adicionar CV: `public/cv-matheus-ansel.pdf` (placeholder — usuário substitui o arquivo real).
- Atualizar `content.ts` e `navigation.ts` com os novos rótulos e âncoras (`#featured`, `#experience` renomeado, etc.).

## SEO & Performance

- Atualizar `index.html`: title e description com keywords alvo (Junior Full Stack Developer, React, Node.js, TypeScript, IT Support, Service Desk, Portfólio).
- Adicionar JSON-LD `Person` no `<head>`.
- Criar `public/robots.txt` e `public/sitemap.xml` (rota `/`).
- Lazy load de imagens de projeto (`loading="lazy"`, `decoding="async"`).
- Manter code-splitting já existente do Vite; garantir `React.lazy` para seções pesadas se necessário.

## Acessibilidade

- `<main>` único, um `<h1>`, hierarquia consistente.
- `aria-label` em todos os botões ícone.
- Foco visível via token `--ring` branco.
- Tap targets ≥ 44px.
- Contraste AA garantido pela paleta all-black + texto near-white.

## Arquivos afetados

- `src/index.css` — nova paleta all-black, remover roxo/gradientes/grid-bg.
- `src/data/developer.ts` — reestruturar skills, projects, experience.
- `src/Hell/content.ts`, `src/Hell/navigation.ts` — novos textos.
- `src/pages/Home.tsx` — nova composição das seções, remover trechos com gradiente/roxo, adicionar Featured Project e formulário.
- `src/components/layout/Header.tsx` — CTA "Download CV" além do GitHub.
- `src/components/layout/Footer.tsx` — minimalista.
- Novos componentes: `sections/FeaturedProject.tsx`, `sections/ContactForm.tsx`, `ui/CopyButton.tsx`.
- `index.html` — SEO + JSON-LD.
- `public/robots.txt`, `public/sitemap.xml`, placeholder `public/cv-matheus-ansel.pdf`.

## Fora do escopo (pergunto antes de fazer)

- Não vou inventar imagens de projetos reais nem descrições técnicas específicas — vou deixar placeholders claros ("Substituir por print real") para você preencher, para não gerar informação falsa.
- Não vou adicionar backend/envio real de e-mail no formulário (usa `mailto:`), a menos que você peça Lovable Cloud.

## Perguntas antes de implementar

1. **Projeto em destaque:** você tem 1 projeto real (nome, stack, link do repo, link demo, 1 print) para eu já preencher? Se não, deixo tudo como placeholder editável.
2. **CV:** você tem o PDF pronto para eu colocar em `public/cv-matheus-ansel.pdf`, ou deixo um placeholder e você sobe depois?
3. **Formulário de contato:** `mailto:` (sem backend, funciona já) ou você quer que eu habilite Lovable Cloud para envio real por e-mail?
