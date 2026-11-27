# Portfólio — Matheus Ansel

[![CI](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml/badge.svg)](https://github.com/MatheusAnsel/matheusansel-dev/actions/workflows/ci.yml)

**Site:** [matheusansel.com](https://matheusansel.com) · **English:** [matheusansel.com/en](https://matheusansel.com/en)

Código do meu portfólio de Analista de Sistemas e Desenvolvedor Full Stack. Mostra os projetos com a arquitetura, os pontos de engenharia e os testes de cada um, a stack por camada, a trajetória, os currículos e o contato. Também tem a página [/servicos](https://matheusansel.com/servicos), para quem precisa de um site ou sistema.

## Destaques técnicos

- **Pré-renderização sem framework.** O build (`scripts/prerender.ts`) gera o HTML final da Home em português, da Home em inglês (`/en`), de `/servicos` e da página 404 com os mesmos componentes React do site. No navegador o React hidrata esse HTML (`hydrateRoot`), então o conteúdo aparece sem esperar o JavaScript e robôs de triagem, buscadores e prévias de link leem tudo. O build falha se faltar alguma seção essencial no HTML.
- **Dois idiomas com URL própria.** `/` em português e `/en` em inglês, com `hreflang`, `canonical` e sitemap. O botão PT/EN troca o idioma e a URL sem recarregar.
- **CSP sem `'unsafe-inline'` em scripts.** `public/_headers` define CSP, HSTS, COOP, `X-Frame-Options` e `Permissions-Policy`; no build o `'unsafe-inline'` do `script-src` é trocado pelo hash SHA-256 de cada script inline.
- **Projetos sincronizados com os READMEs.** Uma GitHub Action lê os READMEs dos repositórios a cada 6 horas, atualiza descrições, tecnologias, demos, capturas e contagem de testes, roda a validação completa e só então publica. Repositório privado nunca vira link: um teste falha se isso acontecer.
- **Testes de verdade.** Vitest e Testing Library cobrem metadados de SEO, cabeçalhos de segurança, paridade entre português e inglês, integridade dos dados e dos links, pré-renderização, idioma e métricas.
- **CI em todo push e PR:** `npm audit` das dependências de produção, tipos, lint, testes e build.

## Stack

React 18, TypeScript (strict), Vite 8 e Tailwind CSS 4. Sem roteador e sem biblioteca de animação: animações em CSS com `IntersectionObserver`. Fontes hospedadas no próprio site. Hospedado no Cloudflare Pages.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:8080
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `dist/` com pré-renderização (`scripts/prerender.ts`) |
| `npm run build:spa` | Só o build do Vite, sem pré-renderizar |
| `npm run preview` | Serve o build localmente |
| `npm run typecheck` | Verificação de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes |
| `npm run sync:projects` | Sincroniza os projetos com os READMEs na hora (use `GITHUB_TOKEN` para evitar limite da API) |

Antes de abrir um PR: `npm run typecheck && npm run lint && npm test && npm run build`.

## Estrutura

```
src/
  content/        tudo o que o site afirma (é aqui que se edita o conteúdo)
    profile.ts      dados pessoais, experiência, formação, certificações e currículos
    projects.ts     projetos em destaque (arquitetura, pontos de engenharia, links, capturas)
    stack.ts        tecnologias por camada e onde cada uma foi usada
    services.ts     página /servicos
    en.ts           textos em inglês (localized.ts aplica por cima do português)
    sync.ts         repositórios sincronizados; projects.synced.json é gerado pela Action
  components/       sections (Hero, Projects, About, Experience, Contact), projects, stack, layout, common, ui
  pages/            Home, Services e NotFound
  lib/              rota, idioma, métricas, modo leve e sincronização de READMEs
  hooks/            idioma, conteúdo, scroll, seção ativa e preferências de movimento
  test/             testes
scripts/
  prerender.ts      pré-renderização, página /en, 404 e hash da CSP
  sync-projects.ts  sincronização com os READMEs
  cv/build_cvs.py   gera os currículos em PDF (português e inglês)
public/             _headers, robots.txt, sitemap.xml, currículos, imagens
```

## Conteúdo

- **Regra:** cada número ou tecnologia citado no site vem do README do projeto ou do perfil. Sem fonte, não entra.
- **Currículos:** o texto fica em `scripts/cv/build_cvs.py`; `python3 scripts/cv/build_cvs.py` gera os PDFs em `public/`. Os PDFs têm `X-Robots-Tag: noindex`: abrem normalmente, mas a busca pelo nome leva ao portfólio. Versões antigas continuam no ar para não quebrar links já enviados.
- **Novo projeto com repositório:** inclua o nome em `PUBLIC_REPOS` (`src/test/data.test.ts`); o teste impede link para repositório privado ou inexistente.

## Sincronização com os READMEs

`.github/workflows/sync-projects.yml` roda a cada 6 horas, pelo botão "Run workflow" ou por `repository_dispatch` (`readme-updated`). Ele lê os repositórios listados em `src/content/sync.ts` e grava `src/content/projects.synced.json`. Se algo mudou, roda tipos, lint, testes e build e só então publica na `main`; se a validação falhar, nada é publicado.

- **Sincronizado:** descrição (primeiro parágrafo do README), tecnologias (badges, seção Stack e tópicos, só nomes conhecidos), link de demo (campo Website do repositório), capturas de tela e contagem de testes.
- **Capturas:** as duas primeiras imagens do próprio repositório citadas no README (PNG, JPEG ou WebP até 1,5 MB) vão para `public/synced/` com hash do conteúdo no nome.
- **Editorial (não sincronizado):** arquitetura, pontos de engenharia e status, em `src/content/projects.ts`.
- **Proteções:** emojis removidos, HTML não passa, campo inválido ou vazio mantém o valor anterior.
- **Repositórios novos:** todo repositório público novo entra em "Outros repositórios públicos", exceto forks, arquivados, os listados em `discovery.ignore` e os com o tópico `portfolio-ignore`.

## Movimento e desempenho

- Cortina de abertura uma vez por sessão, títulos revelados palavra por palavra, botões magnéticos e contadores. Tudo em CSS, com tokens em `src/index.css`.
- As animações rodam mesmo com "reduzir movimento" ativado no sistema. É uma decisão de design deliberada.
- **Modo leve** (`src/lib/perf.ts`): sem aceleração de hardware (WebGL recusado ou renderizador por software), as animações são desligadas e o conteúdo aparece direto. Para testar: `?perf=lite` ou `?perf=full`.
- Imagens em WebP com `width`/`height` e `loading="lazy"`; foto do topo com `preload` e `srcset`.

## Métricas

`src/lib/analytics.ts` só emite eventos (`portfolio:track` no `window`, repassados a Plausible, Umami ou `dataLayer` se existirem): cliques em elementos com `data-track`, projeto visto, profundidade de rolagem e tempo de leitura. Nenhum dado pessoal é coletado.

## Deploy

Cloudflare Pages ligado a este repositório: cada push na `main` publica em [matheusansel.com](https://matheusansel.com) e as outras branches geram preview.

| Campo | Valor |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | 22 (`.node-version`) |

`vercel.json` só redireciona o endereço antigo `matheusansel-dev.vercel.app` para o domínio atual. A versão anterior do site está na tag `v2-portfolio`.

## Uso

O código pode ser consultado e usado como referência. Textos, fotos, currículos e marcas são pessoais e não podem ser reutilizados.
