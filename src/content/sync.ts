// Quais projetos sao sincronizados com o README do GitHub e o que cada um pode atualizar.
// O script (scripts/sync-projects.ts) le esta lista; o site aplica o resultado em projects.ts.
//
// Sincronizado do README/repositorio: descricao (pitch), tecnologias (chips), link de demo
// (homepage do repo), tabela de achados (Telecall) e contagem de testes (Syre).
// NAO sincronizado (decisao editorial, fica em projects.ts): arquitetura em camadas, pontos
// de engenharia, status e capturas de tela.
//
// Barbearia do Barbio nao esta aqui: o repositorio e privado/nao publico.

export interface SyncSource {
  /** id do projeto em projects.ts */
  id: string;
  /** dono/repositorio no GitHub (precisa ser publico) */
  repo: string;
  /** 'homepage' usa o campo Website do repo; 'none' nunca publica demo (ex.: demo fora do ar) */
  demo: 'homepage' | 'none';
  /** le a tabela "vulnerabilidade encontrada | correcao aplicada" */
  findings?: boolean;
  /** le "N testes no total / Os X do backend / Os Y do frontend" */
  tests?: boolean;
}

export const syncSources: SyncSource[] = [
  { id: 'oficina', repo: 'MatheusAnsel/Sistema-para-oficina', demo: 'homepage' },
  { id: 'syre', repo: 'MatheusAnsel/syre', demo: 'homepage', tests: true },
  { id: 'jotajogadbd', repo: 'MatheusAnsel/streamer-landing-page', demo: 'homepage' },
  { id: 'ecanbuy', repo: 'MatheusAnsel/Ecanbuy', demo: 'homepage' },
  { id: 'telecall', repo: 'MatheusAnsel/ConnectCall', demo: 'none', findings: true },
];
