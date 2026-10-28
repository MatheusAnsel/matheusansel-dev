# matheusansel-dev

[![CI](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml/badge.svg)](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml)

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
| `npm run build` | Build de produção em `dist/` e pré-renderização da Home no HTML (`scripts/prerender.ts`) |
| `npm run build:spa` | Só o build do Vite, sem pré-renderizar |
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

## Sincronização com os READMEs do GitHub

Os projetos acompanham os READMEs dos repositórios sozinhos. A Action `.github/workflows/sync-projects.yml`
roda a cada 6 horas (e pelo botão "Run workflow"), lê o README e os metadados de cada repositório listado
em `src/content/sync.ts` e grava o resultado em `src/content/projects.synced.json`. Se algo mudou, ela roda
tipos, lint, testes e build e só então publica em `main` (a Vercel faz o deploy). Se a validação falhar,
nada é publicado e o GitHub avisa por e-mail.

- **Sincronizado:** descrição (primeiro parágrafo do README), tecnologias (badges, seção Stack/Tecnologias e
  tópicos, só nomes da lista `KNOWN_TECH`), link de demo (campo Website do repositório), tabela de achados do
  Telecall e contagem de testes do Syre ("N testes no total / Os X do backend / Os Y do frontend", só vale se a soma bater).
- **Capturas de tela (sincronizadas):** as duas primeiras imagens do próprio repositório citadas no README
  (Markdown ou `<img>`; PNG, JPEG ou WebP de até 1,5 MB; badges, SVG e imagens de outros sites são ignorados) são baixadas
  para `public/synced/` e aparecem no cartão de "Mais projetos". O tipo e o tamanho vêm do conteúdo do arquivo, e o
  nome leva um hash dele: imagem trocada no repositório vira arquivo novo e a antiga é apagada. Nos projetos em destaque
  elas substituem as de `src/assets/projects` só quando há imagens suficientes e com a orientação do layout (duas em pé
  para `mobile`, duas deitadas para `desktop`); senão ficam as de `src/assets`.
- **Não sincronizado (editorial, em `src/content/projects.ts`):** arquitetura em camadas, pontos de engenharia e
  status. Se o README mudar muito, revise esses textos.
- **Proteções:** emojis são removidos, HTML não passa, campo inválido ou vazio é descartado e o site usa o valor
  anterior, e o Telecall nunca recebe demo (a demonstração na AWS saiu do ar). A Barbearia não é sincronizada
  porque o repositório não é público.
- **Rodar na hora:** `npm run sync:projects` (com `GITHUB_TOKEN` para evitar o limite de requisições).
- **Atualização instantânea (opcional):** para atualizar assim que o README for editado, em cada repositório de
  projeto crie um workflow que envie `repository_dispatch` com `event_type: readme-updated` a este repositório,
  usando um token com acesso só ao `matheusansel-dev` guardado como secret. Sem isso vale o intervalo de 6 horas.
- **Novos repositórios (automático):** todo repositório **público** novo da conta entra na seção "Mais projetos" na
  próxima sincronização, com título e descrição do README, tecnologias (badges, seção Stack e tópicos), status (linha
  `> **Status: ...**` do README, ou "Repositório público"), linguagem, link do código e a demo, se o campo Website estiver
  preenchido. Ficam de fora forks, arquivados, o repositório do perfil, os já curados, os listados em `discovery.ignore`
  (`src/content/sync.ts`) e qualquer um com o tópico `portfolio-ignore` no GitHub. Um repositório só aparece quando o README
  tem um parágrafo de apresentação. Se virar privado, for arquivado ou apagado, sai sozinho. Os mais novos vêm primeiro.
- **Promover um projeto a destaque:** adicione-o em `src/content/projects.ts` (arquitetura, pontos de engenharia, capturas) e
  em `src/content/sync.ts`; ele deixa de aparecer em "Mais projetos".

## Decisões de performance e acessibilidade

- Fundo 3D (`components/background/`): uma única nuvem de pontos que vira, conforme o scroll, camadas → banco de dados → rede → escudo → pipeline de CI → hélice. A transformação roda na GPU (shader); as formas são funções puras e testadas em `shapes.ts`. O Three.js é um chunk separado (~131 KB gzip), baixado só quando o navegador está ocioso, e não é baixado sem WebGL. Com `prefers-reduced-motion` o fundo aparece parado (um único quadro, sem loop de animação, sem transformação no scroll e sem seguir o cursor). No mobile usa 900 pontos (desktop, 2600) e DPR menor; pausa com a aba oculta.
- Modo leve (`src/lib/perf.ts`): quando o navegador não tem aceleração de hardware (WebGL recusado por `failIfMajorPerformanceCaveat` ou renderizador por software, como SwiftShader e llvmpipe), o site marca `<html data-perf="lite">`. Nesse modo o Three.js nem é baixado, o fundo vira os mesmos pontos desenhados uma vez num canvas 2D (`background/still2d.ts`), e inclinação 3D, parallax, reveals, pulsos e sombras são desligados. Se a cena WebGL rodar abaixo de ~25 quadros por segundo nos primeiros quadros, o site muda sozinho para o modo leve. Para testar: `?perf=lite` ou `?perf=full` na URL.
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
- Currículos: quatro versões em PDF, uma por tipo de vaga (desenvolvedor, analista de sistemas, analista de dados e suporte de TI), cada uma também em inglês (`-en.pdf`). O texto fica em `scripts/cv/build_cvs.py`; rode `python3 scripts/cv/build_cvs.py` para gerar os arquivos em `public/`. A lista do site fica em `cvOptions` (`src/content/profile.ts`) e, em inglês, em `cvOptionsEn` (`src/content/en.ts`): o botão PT/EN troca os quatro links. `cv-matheus-ansel.pdf` e `cv-matheus-ansel-en.pdf` são cópias da versão de desenvolvedor, mantidas para links antigos.
- `index.html`: título, descrição, Open Graph e JSON-LD. Mantenha `canonical`, `og:url` e `og:image` com URL absoluta.

Ao adicionar um projeto com link de repositório, inclua o nome dele em `PUBLIC_REPOS` em `src/test/data.test.ts`; o teste impede link para repositório que não existe ou é privado.

## Deploy

O deploy é feito na Vercel a cada push na branch `main` (as demais branches geram preview). Antes de abrir um PR, rode `npm run typecheck && npm run lint && npm test && npm run build`. O CI (`.github/workflows/ci.yml`) repete esses quatro passos, mais `npm audit` das dependências de produção, em todo push na `main` e em todo pull request.
