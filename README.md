# matheusansel-dev

Portfólio pessoal de Matheus Ansel (V3): projetos como experiências com a arquitetura à mostra, stack como mapa de conexões, camada de segurança, testes, trajetória e contato.

Site: https://matheusansel-dev.vercel.app

## Stack

React 18, TypeScript, Vite e Tailwind CSS 4. Testes com Vitest e Testing Library. Three.js só no fundo 3D; o restante do 3D usa CSS (`perspective` e `translate3d`) e os reveals usam `IntersectionObserver`, sem biblioteca de animação.

## Como rodar

```bash
npm install
npm run dev        # servidor local em http://localhost:8080
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run typecheck` | Verificação de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes (mailto, metadados SEO, integridade dos dados, renderização da Home) |

## Versões

- `main`: V2, a versão publicada na Vercel (também marcada na tag `v2-portfolio`). Não foi alterada.
- `v3`: esta versão. A Vercel gera um preview da branch; só vira produção se você fizer o merge em `main`.

## Métricas (V2 x V3)

`src/lib/analytics.ts` só emite eventos; nenhum dado sai do navegador até você conectar um provedor.
Cada evento é um `CustomEvent` `portfolio:track` no `window` e também é repassado a `window.plausible`,
`window.umami` e `window.dataLayer` se existirem. Eventos: `cta_click` (qualquer elemento com
`data-track="<id>"`: hero, projetos, GitHub, LinkedIn, e-mail, CV), `project_view`, `scroll_depth`
(25, 50, 75 e 100) e `engagement_time`. Para comparar com a V2, ligue o mesmo provedor nas duas.

## Decisões de performance e acessibilidade

- Fundo 3D (`components/background/`): uma única nuvem de pontos que vira, conforme o scroll, camadas → banco de dados → rede → escudo → pipeline de CI → hélice. A transformação roda na GPU (shader); as formas são funções puras e testadas em `shapes.ts`. O Three.js é um chunk separado (~131 KB gzip), baixado só quando o navegador está ocioso, e nunca com `prefers-reduced-motion` ou sem WebGL. No mobile usa 900 pontos (desktop, 2600) e DPR menor; pausa com a aba oculta.
- Framer Motion foi removido (reveals e parallax são CSS + `IntersectionObserver`).
- Cor de destaque única: `--signal` em `src/index.css`. O fundo 3D repete o mesmo vermelho em `scene.ts` (`SIGNAL`); se mudar um, mude o outro.
- Imagens reais em WebP com `width`/`height` (sem layout shift) e `loading="lazy"`.
- A API do GitHub só é consultada quando a seção se aproxima da tela.
- No mobile e em telas de toque não há inclinação nem profundidade; `prefers-reduced-motion` desliga animações, reveals e pulsos.
- Todo conteúdo é HTML semântico e existe sem hover. `index.html` traz um bloco `<noscript>` com o essencial.
- Limitação conhecida: o site continua sendo uma SPA (sem SSR/SSG). Crawlers que executam JS indexam tudo; um pré-render estático seria o próximo passo.

## Estrutura

```
src/
  content/        textos, dados e links do site (é aqui que se edita o conteúdo)
    profile.ts      dados pessoais, trajetória, experiência e certificações
    projects.ts     os seis projetos (arquitetura, pontos de engenharia, links, capturas)
    stack.ts        camadas, conexões, segurança e testes
    content.ts      títulos, descrições e rótulos de cada seção
    navigation.ts   links do menu e do rodapé
  components/
    sections/       Hero, Projects, Experience, About, Contact, GithubActivity
    projects/       ProjectStage (um projeto como experiência) e ProjectShots (capturas reais)
    stack/          StackMap (arquitetura viva), SecurityLayer e Quality
    common/         LayerStack (camadas em 3D), Reveal, Chip, SectionHeading, Analytics
    layout/         Header, Footer, Layout
  hooks/           useGithub (cache de sessão), useScrollProgress, usePointerTilt, useActiveSection
  lib/              mailto e ícones de tecnologia
  pages/            Home e NotFound
  test/             testes
```

## Onde editar o conteúdo

- `src/content/profile.ts`, `projects.ts` e `stack.ts`: tudo que o site afirma. Cada fato vem do README do projeto ou do perfil; não inclua número ou tecnologia sem essa fonte. A fonte é o README do perfil no GitHub e o perfil do LinkedIn; se algo mudar lá, atualize aqui.
- `src/content/content.ts` e `src/content/navigation.ts`: textos das seções e menu.
- `public/cv-matheus-ansel.pdf`: currículo (mantenha o nome do arquivo).
- `index.html`: título, descrição, Open Graph e JSON-LD. Mantenha `canonical`, `og:url` e `og:image` com URL absoluta.

Ao adicionar um projeto com link de repositório, inclua o nome dele em `PUBLIC_REPOS` em `src/test/data.test.ts`; o teste impede link para repositório que não existe ou é privado.

## Deploy

O deploy é feito na Vercel a cada push na branch `main` (as demais branches geram preview). Antes de abrir um PR, rode `npm run typecheck && npm run lint && npm test && npm run build`.
