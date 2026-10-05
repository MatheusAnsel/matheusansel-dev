// Camada de medicao SEM provedor: so emite eventos. Nenhum dado sai do navegador ate voce
// conectar um provedor (veja "Métricas" no README). Pensada para comparar a V2 com a V3.
//
// Eventos emitidos:
//   cta_click        { id }                 cliques em elementos com data-track="<id>"
//   project_view     { id }                 projeto ficou ~50% visivel (uma vez por visita)
//   scroll_depth     { percent }            25, 50, 75 e 100 (uma vez por visita)
//   engagement_time  { seconds }            tempo com a aba visivel, enviado ao sair da pagina

export type TrackProps = Record<string, string | number>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    plausible?: (name: string, opts?: { props?: TrackProps }) => void;
    umami?: { track: (name: string, props?: TrackProps) => void };
  }
}

export const TRACK_EVENT = 'portfolio:track';

export function track(name: string, props: TrackProps = {}): void {
  if (typeof window === 'undefined') return;
  try {
    // 1) evento DOM generico: qualquer provedor pode escutar `portfolio:track`
    window.dispatchEvent(new CustomEvent(TRACK_EVENT, { detail: { name, props } }));
    // 2) provedores comuns, se estiverem carregados na pagina
    window.plausible?.(name, { props });
    window.umami?.track(name, props);
    window.dataLayer?.push({ event: name, ...props });
    if (import.meta.env.DEV) console.debug('[track]', name, props);
  } catch {
    // Medicao nunca pode quebrar a pagina.
  }
}

/** Dispara `fn` no maximo uma vez por chave durante a visita. */
const fired = new Set<string>();
export function trackOnce(key: string, name: string, props: TrackProps = {}): void {
  if (fired.has(key)) return;
  fired.add(key);
  track(name, props);
}

export function resetTrackOnce(): void {
  fired.clear();
}
