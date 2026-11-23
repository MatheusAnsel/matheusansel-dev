// As APIs das demonstracoes (Syre, ITSM, brasil-econ-dashboard) ficam no plano gratuito do Render,
// que desliga o servidor depois de ~15 min sem uso; o primeiro acesso leva perto de 1 minuto.
//
// Em vez de um ping periodico (que gastaria as horas gratuitas mesmo sem ninguem olhando), o
// portfolio acorda a API so quando um visitante de verdade chega perto da demo: quando o projeto
// aparece na tela ou quando o ponteiro/foco chega no botao "Ver publicado". Assim o servidor ja esta
// subindo enquanto a pessoa le o projeto, e a demo abre mais rapido.
//
// - Uma requisicao por API por visita (deduplicada aqui), so GET no /health publico, sem dados.
// - `no-cors`: a resposta e opaca e nao e lida; a pagina nunca espera por ela nem mostra erro.
//   Falha de conexao aqui nao e escondida de ninguem: a demo continua mostrando o proprio estado
//   de carregamento/erro quando o visitante abre.
// - Os hosts precisam estar no connect-src da CSP (public/_headers).

export const DEMO_HEALTH: Record<string, string> = {
  syre: 'https://syre-7jt3.onrender.com/health',
  itsm: 'https://itsm-api-lz5v.onrender.com/api/health',
  'brasil-econ': 'https://brasil-econ-api.onrender.com/health',
};

const woken = new Set<string>();

/** Acorda a API da demo do projeto, no maximo uma vez por visita. Nunca lanca erro. */
export function wakeDemo(id: string, fetchImpl: typeof fetch = globalThis.fetch): boolean {
  const url = DEMO_HEALTH[id];
  if (!url || woken.has(id) || typeof fetchImpl !== 'function') return false;
  woken.add(id);
  try {
    void fetchImpl(url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', keepalive: true }).catch(() => undefined);
  } catch {
    // Acordar a API e um extra: nunca pode quebrar a pagina.
  }
  return true;
}

/** So para testes. */
export function resetWokenDemos(): void {
  woken.clear();
}
