// Quais projetos sao sincronizados com o README do GitHub e o que cada um pode atualizar.
// O script (scripts/sync-projects.ts) le esta lista; o site aplica o resultado em projects.ts.
//
// Sincronizado do README/repositorio: descricao (pitch), tecnologias (chips), link de demo
// (homepage do repo) e contagem de testes (Syre).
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
  { id: 'itsm', repo: 'MatheusAnsel/ITSM', demo: 'homepage' },
  { id: 'brasil-econ', repo: 'MatheusAnsel/brasil-econ-dashboard', demo: 'homepage' },
  // Silva Pneus nao esta aqui: o repositorio (borrachariasilva) e do cliente e ficou privado.
  // Em desenvolvimento: sem demo no portfólio até a loja ficar pronta.
  { id: 'ecanbuy', repo: 'MatheusAnsel/Ecanbuy', demo: 'none' },
];

/**
 * README do perfil: a tabela "Projetos em destaque" define a ORDEM dos projetos no site e o titulo,
 * a descricao e as tecnologias de cada um (o portfolio fica igual ao perfil do GitHub). A capa do
 * cartao so e usada como captura se o README do proprio projeto nao tiver imagens, porque la elas
 * estao em resolucao maior. Projetos curados fora da tabela (Barbearia) vem depois.
 */
export const profileSource = { repo: 'MatheusAnsel/MatheusAnsel' };

/**
 * Descoberta automatica: todo repositorio PUBLICO novo da conta aparece em "Mais projetos"
 * na proxima sincronizacao (a cada 6 horas), com descricao, tecnologias e links tirados do README.
 * Fora: forks, arquivados, o repositorio do perfil, os ja curados acima, os de `ignore` e
 * qualquer um com o topico do GitHub `portfolio-ignore`. Repositorio sem descricao util no README
 * so aparece depois que o README tiver um paragrafo de apresentacao.
 */
export const discovery = {
  owner: 'MatheusAnsel',
  profileRepo: 'MatheusAnsel',
  // ConnectCall (Telecall) e privado; fica no ignore para nao voltar sozinho se for reaberto.
  // Exercícios de bootcamp (DIO) ficam fora: ao lado dos sistemas completos, puxam o nível para baixo.
  // O proprio portfolio nao aparece como projeto dentro dele mesmo.
  ignore: ['ConnectCall', 'dio-processo-seletivo-java', 'desafio-banco-terminal', 'matheusansel-dev'] as string[],
  optOutTopic: 'portfolio-ignore',
  max: 12,
};
