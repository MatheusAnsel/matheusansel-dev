# matheusansel-dev

[![CI](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml/badge.svg)](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml)

Portfólio pessoal de Matheus Ansel: projetos como experiências com a arquitetura à mostra, stack como mapa de conexões, camada de segurança, testes, trajetória e contato.

Site: https://matheusansel.com

## Stack

Next.js 16 (App Router, exportação estática), React 19, TypeScript (strict) e Tailwind CSS 4. Testes com Vitest e Testing Library. O build gera HTML, CSS e JS em `dist/`, sem servidor em produção: a Home (`src/app/page.tsx`), a página 404 (`src/app/not-found.tsx`) e o `/me.json` (`src/app/me.json/route.ts`). O 3D usa CSS (`perspective` e `translate3d`) e as animações são CSS com `IntersectionObserver`, sem biblioteca de animação.

## Movimento

Linguagem cinematográfica definida em tokens no `src/index.css` (`--ease-cine`, `--ease-out`, `--dur-fast`, `--dur-base`, `--dur-slow`, `--stagger`), toda em CSS com `IntersectionObserver` e alguns listeners de ponteiro, sem biblioteca de animação:

- cortina de abertura branca na primeira visita da sessão: as tecnologias passam uma a uma, depois o nome, e a folha sobe com a base curva (só CSS, não bloqueia cliques);
- topo em tela cheia com o retrato se dissolvendo no preto e o nome numa faixa em movimento (o `<h1>` é a primeira passagem; as repetições são decorativas);
- barra do topo que some ao rolar e dá lugar a um botão redondo, que abre o menu lateral (painel branco com a borda curva, `Header.tsx`);
- projetos como lista de linhas grandes; no desktop a captura segue o cursor (`ProjectPreview`) e clicar na linha abre os detalhes;
- faixas de telas que deslizam em sentidos opostos com a rolagem (`ScrollGallery`);
- títulos revelados palavra por palavra (`SplitWords` + `Reveal variant="mask"`) e imagens que abrem de baixo para cima (`Reveal variant="clip"`);
- botões magnéticos (`data-magnetic`, `PointerFx`), preenchimento que sobe no hover (`.fill-hover`) e números que contam até o valor (`CountUp`);
- fecho em uma folha com o topo arredondado, convite em letras grandes e botão redondo para o WhatsApp.

No modo leve (sem aceleração de hardware, `?perf=lite` para testar), tudo isso é desligado (a opção do sistema "reduzir movimento" é ignorada de propósito) e o conteúdo aparece direto. Sem JavaScript, o HTML pré-renderizado aparece completo.

A entrada do topo é só CSS e começa no primeiro desenho da página. O `next build` gera o HTML completo da Home e o React só o hidrata, então o texto aparece sem esperar o JavaScript. O `<head>` (metadados, Open Graph, JSON-LD e o script que liga a cortina) fica em `src/app/layout.tsx` e `src/content/site.ts`; tudo que tem estado ou evento do navegador fica abaixo de `src/components/SiteShell.tsx` (`'use client'`).

## Como rodar

```bash
npm install
npm run dev        # servidor local em http://localhost:8080
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | `next build` (site estático em `dist/`) e `scripts/postbuild.ts` (confere o HTML, ajusta a 404 e grava a CSP) |
| `npm run typecheck` | Verificação de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes (metadados SEO, cabeçalhos de segurança, página 404, integridade dos dados, renderização da Home) |

## Versões

- `main`: a versão publicada no Cloudflare Pages. Outras branches geram preview; só viram produção com o merge em `main`.
- A versão anterior do site fica preservada na tag `v2-portfolio`.

## Métricas

`src/lib/analytics.ts` só emite eventos; nenhum dado sai do navegador até você conectar um provedor.
Cada evento é um `CustomEvent` `portfolio:track` no `window` e também é repassado a `window.plausible`,
`window.umami` e `window.dataLayer` se existirem. Eventos: `cta_click` (qualquer elemento com
`data-track="<id>"`: hero, projetos, GitHub, LinkedIn, e-mail, CV), `project_view`, `scroll_depth`
(25, 50, 75 e 100) e `engagement_time` (cada envio leva só os segundos novos desde o anterior; a soma da visita é o tempo total).

## Sincronização com os READMEs do GitHub

Os projetos acompanham os READMEs dos repositórios sozinhos. A Action `.github/workflows/sync-projects.yml`
roda a cada 6 horas (e pelo botão "Run workflow"), lê o README e os metadados de cada repositório listado
em `src/content/sync.ts` e grava o resultado em `src/content/projects.synced.json`. Se algo mudou, ela roda
tipos, lint, testes e build e só então publica em `main` (o Cloudflare Pages faz o deploy). Se a validação falhar,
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
  anterior. Barbearia e Silva Pneus não são sincronizadas porque os repositórios não são públicos (a captura
  da Silva Pneus fica em `public/shots/`, que a sincronização não apaga). O Telecall saiu do site quando o
  repositório ficou privado. Nenhum link do site pode apontar para repositório privado: o teste
  `nenhum projeto ou cartao linka repositorio privado` falha se isso acontecer.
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
- Todo conteúdo é HTML semântico, existe sem hover e já vem no HTML gerado no build (funciona sem JavaScript).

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
  app/              rotas do Next.js: layout (head), página inicial, 404 e /me.json
  lib/              medição, idioma, modo leve e ícones de tecnologia
  views/            Home e NotFound (conteúdo das páginas)
  test/             testes
```

## Onde editar o conteúdo

- `src/content/profile.ts`, `projects.ts` e `stack.ts`: tudo que o site afirma. Cada fato vem do README do projeto ou do perfil; não inclua número ou tecnologia sem essa fonte. A fonte é o README do perfil no GitHub e o perfil do LinkedIn; se algo mudar lá, atualize aqui.
- `src/content/content.ts` e `src/content/navigation.ts`: textos das seções e menu.
- Currículos: quatro versões em PDF, uma por tipo de vaga (desenvolvedor, analista de sistemas, analista de dados e suporte de TI), cada uma também em inglês (`-en.pdf`). O texto fica em `scripts/cv/build_cvs.py`; rode `python3 scripts/cv/build_cvs.py` para gerar os arquivos em `public/`. A lista do site fica em `cvOptions` (`src/content/profile.ts`) e, em inglês, em `cvOptionsEn` (`src/content/en.ts`): o botão PT/EN troca os quatro links. `cv-matheus-ansel.pdf` e `cv-matheus-ansel-en.pdf` são cópias da versão de desenvolvedor, mantidas para links antigos.
- `src/app/layout.tsx` e `src/content/site.ts`: título, descrição, Open Graph e JSON-LD (o cargo e a descrição vêm de `profile.ts` e `lang.ts`, sem cópia).

Ao adicionar um projeto com link de repositório, inclua o nome dele em `PUBLIC_REPOS` em `src/test/data.test.ts`; o teste impede link para repositório que não existe ou é privado.

## Deploy

O site é hospedado no Cloudflare Pages, no domínio https://matheusansel.com (antes, matheusansel.pages.dev), conectado a este repositório pelo GitHub. Cada push na `main` publica em produção e as demais branches geram preview.

Configuração do projeto no Cloudflare Pages:

| Campo | Valor |
|---|---|
| Framework preset | None (o build já é estático) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | 22 (lido de `.node-version`) |

`public/_headers` define os cabeçalhos de segurança (CSP, HSTS, COOP) e o cache dos arquivos de `assets/`. No build, `scripts/postbuild.ts` troca o `'unsafe-inline'` do `script-src` pelos hashes dos scripts inline gerados pelo Next (e falha se não conseguir ou se a linha passar do limite de 2.000 caracteres do Cloudflare). O Next gera `dist/404.html`, que o Pages entrega com status 404 em qualquer caminho que não existe.

`vercel.json` só redireciona o endereço antigo `matheusansel-dev.vercel.app` para o domínio atual; mantenha enquanto houver links antigos circulando.

Para trocar o endereço oficial (por exemplo, para um domínio próprio), atualize `SITE_URL` em `src/content/site.ts` (canonical, Open Graph e JSON-LD), `public/sitemap.xml`, `public/robots.txt`, `socials.portfolio` em `src/content/profile.ts` e `LINKS['portfolio']` em `scripts/cv/build_cvs.py` (depois rode o script para regerar os currículos).

Antes de abrir um PR, rode `npm run typecheck && npm run lint && npm test && npm run build`. O CI (`.github/workflows/ci.yml`) repete esses quatro passos, mais `npm audit` das dependências de produção, em todo push na `main` e em todo pull request.
