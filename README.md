# matheusansel-dev

Portfólio pessoal de Matheus Ansel: projetos, experiência prática, skills, repositórios do GitHub e contato.

Site: https://matheusansel-dev.vercel.app

## Stack

React 18, TypeScript, Vite, Tailwind CSS 4 e Framer Motion. Testes com Vitest e Testing Library.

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

## Estrutura

```
src/
  content/        textos, dados e links do site (é aqui que se edita o conteúdo)
    profile.ts      dados pessoais, skills, projetos, experiência e certificações
    content.ts      títulos, descrições e rótulos de cada seção
    navigation.ts   links do menu e do rodapé
  components/
    sections/       uma seção por arquivo: Hero, About, Projects, Skills, Experience, GithubActivity, Contact
    common/         Chip, SectionHeading e animações compartilhadas
    layout/         Header, Footer, Layout
  hooks/useGithub.ts  perfil e repositórios do GitHub, com cache de sessão
  lib/              mailto e ícones de tecnologia
  pages/            Home e NotFound
  test/             testes
```

## Onde editar o conteúdo

- `src/content/profile.ts`: dados pessoais, skills, projetos, experiência e certificações. A fonte é o README do perfil no GitHub e o perfil do LinkedIn; se algo mudar lá, atualize aqui.
- `src/content/content.ts` e `src/content/navigation.ts`: textos das seções e menu.
- `public/cv-matheus-ansel.pdf`: currículo (mantenha o nome do arquivo).
- `index.html`: título, descrição, Open Graph e JSON-LD. Mantenha `canonical`, `og:url` e `og:image` com URL absoluta.

Ao adicionar um projeto com link de repositório, inclua o nome dele em `PUBLIC_REPOS` em `src/test/data.test.ts`; o teste impede link para repositório que não existe ou é privado.

## Deploy

O deploy é feito na Vercel a cada push na branch `main`. Antes de abrir um PR, rode `npm run typecheck && npm run lint && npm test && npm run build`.
