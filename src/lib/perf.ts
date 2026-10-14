// Deteccao de maquinas sem aceleracao de hardware (GPU desligada ou navegador usando renderizacao
// por software). Nesses casos o site entra no "modo leve": sem WebGL, sem transformacoes 3D e sem
// animacoes continuas. O conteudo e o layout sao os mesmos.

export type PerfTier = 'full' | 'lite';

/** Nomes de renderizadores por software que os navegadores reportam no lugar de uma GPU. */
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic|mesa offscreen/i;

type Listener = () => void;
const listeners = new Set<Listener>();

const root = () => (typeof document === 'undefined' ? null : document.documentElement);

/** Le o "?perf=lite" ou "?perf=full" da URL, util para testar os dois modos. */
export function perfOverride(search: string): PerfTier | null {
  const value = new URLSearchParams(search).get('perf');
  return value === 'lite' || value === 'full' ? value : null;
}

/**
 * Verdadeiro quando o navegador nao tem WebGL acelerado. `failIfMajorPerformanceCaveat` faz o
 * navegador recusar o contexto quando ele cairia em renderizacao por software; o nome do
 * renderizador e uma segunda checagem para navegadores que nao respeitam essa opcao.
 */
export function isSoftwareRendering(doc: Document): boolean {
  let gl: WebGLRenderingContext | null = null;
  try {
    const canvas = doc.createElement('canvas');
    gl = (canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: true })) as WebGLRenderingContext | null;
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    return SOFTWARE_RENDERER.test(renderer);
  } catch {
    return true;
  } finally {
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

export function currentTier(): PerfTier {
  return root()?.dataset.perf === 'lite' ? 'lite' : 'full';
}

/** Define o modo e avisa quem esta ouvindo (hooks e o fundo). */
export function setTier(tier: PerfTier): void {
  const el = root();
  if (!el || currentTier() === tier) return;
  el.dataset.perf = tier;
  listeners.forEach((l) => l());
}

export function subscribeTier(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Roda uma vez, antes de a pagina ser desenhada. */
export function initPerfTier(): PerfTier {
  if (typeof document === 'undefined') return 'full';
  const forced = perfOverride(window.location.search);
  const tier = forced ?? (isSoftwareRendering(document) ? 'lite' : 'full');
  setTier(tier);
  return tier;
}
