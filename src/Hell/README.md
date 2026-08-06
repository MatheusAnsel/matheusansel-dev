# Hell — Conteúdo editável

Tudo que aparece como **texto visível** ou **referência de botão/link** está aqui.
Editar estes arquivos não exige mexer nos componentes.

## Arquivos

- `content.ts` — Títulos, subtítulos, descrições e rótulos de cada seção.
- `navigation.ts` — Links do header (âncoras) e rodapé.
- Reexportações via `index.ts` → importar tudo com `@/Hell`.
- Dados do desenvolvedor (skills, projetos, experiência): `src/data/developer.ts`.

## Onde substituir seu CV

Coloque seu PDF em `public/cv-matheus-ansel.pdf` (mantendo o mesmo nome), ou
altere a URL em `developerInfo.cvUrl` e `heroContent.ctas.cv.href`.

## Onde adicionar projetos reais

`src/data/developer.ts` → `featuredProject` (destaque) e `projects` (grid).
Cada projeto aceita: título, descrição, `image`, `features`, `stack`,
`architecture`, `challenges`, `repo`, `demo`.
