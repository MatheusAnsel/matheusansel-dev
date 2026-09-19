# matheusansel-dev

Portfólio pessoal de Matheus Ansel: projetos, experiência prática, skills, repositórios do GitHub e contato.

Site: https://matheusansel-dev.vercel.app

## Stack

React 18, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, Framer Motion. Testes com Vitest e Testing Library.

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

## Onde editar o conteúdo

- `src/Hell/content.ts`: títulos, descrições e rótulos de cada seção
- `src/Hell/navigation.ts`: links do menu e do rodapé
- `src/data/developer.ts`: dados pessoais, skills, projetos e experiência
- `public/cv-matheus-ansel.pdf`: currículo (mantenha o nome do arquivo)
- `index.html`: título, descrição, Open Graph e JSON-LD. Mantenha `canonical`, `og:url` e `og:image` com URL absoluta.

## Deploy

O deploy é feito na Vercel a cada push na branch `main`. Antes de abrir um PR, rode `npm run typecheck && npm run lint && npm test && npm run build`.
