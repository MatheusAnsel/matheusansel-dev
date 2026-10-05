// Formas do fundo 3D. Cada uma e uma nuvem de N pontos com o MESMO N, para que o shader
// consiga levar cada ponto de uma forma para a outra. Funcoes puras e deterministicas (testadas).
// Tema: as camadas de um sistema, do hero ao contato.

export type ShapeName = 'layers' | 'database' | 'network' | 'shield' | 'loop' | 'helix';

/** Ordem = ordem de aparicao conforme o scroll. */
export const SHAPE_ORDER: ShapeName[] = ['layers', 'database', 'network', 'shield', 'loop', 'helix'];

const RADIUS = 1.6;

/** PRNG deterministico (mulberry32): a mesma forma sai igual em toda visita e nos testes. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Escala para caber numa esfera de raio RADIUS e centraliza na origem. */
function fit(p: Float32Array): Float32Array {
  const n = p.length / 3;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < n; i++) { cx += p[i * 3]; cy += p[i * 3 + 1]; cz += p[i * 3 + 2]; }
  cx /= n; cy /= n; cz /= n;
  let max = 0;
  for (let i = 0; i < n; i++) {
    p[i * 3] -= cx; p[i * 3 + 1] -= cy; p[i * 3 + 2] -= cz;
    max = Math.max(max, Math.hypot(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]));
  }
  const k = max > 0 ? RADIUS / max : 1;
  for (let i = 0; i < p.length; i++) p[i] *= k;
  return p;
}

/** Cinco planos empilhados (frontend, API, seguranca, dados, infra), cada um uma grade de pontos. */
function layers(n: number): Float32Array {
  const p = new Float32Array(n * 3);
  const planes = 5;
  const per = Math.ceil(n / planes);
  const side = Math.ceil(Math.sqrt(per));
  for (let i = 0; i < n; i++) {
    const plane = Math.min(planes - 1, Math.floor(i / per));
    const k = i - plane * per;
    p[i * 3] = ((k % side) / (side - 1) - 0.5) * 2.4;
    p[i * 3 + 1] = (plane - (planes - 1) / 2) * 0.55;
    p[i * 3 + 2] = (Math.floor(k / side) / (side - 1) - 0.5) * 2.4;
  }
  return fit(p);
}

/** Banco de dados: cilindro feito de aneis empilhados, com tampa e fundo. */
function database(n: number): Float32Array {
  const r = rng(11);
  const p = new Float32Array(n * 3);
  const bands = 4;
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const band = Math.floor(r() * bands);
    const y = -1 + (band / (bands - 1)) * 2 * 0.9;
    const cap = r() < 0.18;
    const rad = cap ? Math.sqrt(r()) * 1 : 1;
    const yy = cap ? (r() < 0.5 ? -1 : 1) * 0.95 : y + (r() - 0.5) * 0.06;
    p[i * 3] = Math.cos(a) * rad;
    p[i * 3 + 1] = yy;
    p[i * 3 + 2] = Math.sin(a) * rad;
  }
  return fit(p);
}

/** Rede / nuvem: pontos distribuidos numa esfera (espiral de Fibonacci). */
function network(n: number): Float32Array {
  const p = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = golden * i;
    p[i * 3] = Math.cos(t) * rad;
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = Math.sin(t) * rad;
  }
  return fit(p);
}

/** Escudo (seguranca): contorno e preenchimento de um escudo, levemente curvo em z. */
function shield(n: number): Float32Array {
  const r = rng(23);
  const p = new Float32Array(n * 3);
  const halfWidth = (y: number) => (y >= 0 ? 0.85 : 0.85 * Math.sqrt(Math.max(0, 1 - (y / 1.25) ** 2)));
  for (let i = 0; i < n; i++) {
    const y = -1.25 + r() * 2.25;
    const w = halfWidth(y);
    const edge = r() < 0.35;
    const x = edge ? (r() < 0.5 ? -w : w) : (r() * 2 - 1) * w;
    const z = 0.28 * (1 - (x / 0.85) ** 2) + (r() < 0.5 ? -0.07 : 0.07);
    p[i * 3] = x;
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = z;
  }
  return fit(p);
}

/** Laco de CI/CD: um no toroidal (torus knot) percorrido por um unico fio de pontos. */
function loop(n: number): Float32Array {
  const r = rng(37);
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 * 2;
    const rr = 1 + 0.45 * Math.cos(3 * t / 2);
    const j = 0.05;
    p[i * 3] = rr * Math.cos(t) + (r() - 0.5) * j;
    p[i * 3 + 1] = 0.45 * Math.sin(3 * t / 2) + (r() - 0.5) * j;
    p[i * 3 + 2] = rr * Math.sin(t) + (r() - 0.5) * j;
  }
  return fit(p);
}

/** Helice dupla: a trajetoria (timeline) e o final do site. */
function helix(n: number): Float32Array {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const strand = i % 2;
    const t = (Math.floor(i / 2) / (n / 2)) * Math.PI * 6;
    p[i * 3] = Math.cos(t + strand * Math.PI) * 0.8;
    p[i * 3 + 1] = (t / (Math.PI * 6) - 0.5) * 3.2;
    p[i * 3 + 2] = Math.sin(t + strand * Math.PI) * 0.8;
  }
  return fit(p);
}

const builders: Record<ShapeName, (n: number) => Float32Array> = { layers, database, network, shield, loop, helix };

export function buildShape(name: ShapeName, count: number): Float32Array {
  return builders[name](count);
}

export function buildAll(count: number): Float32Array[] {
  return SHAPE_ORDER.map((s) => buildShape(s, count));
}

export const SHAPE_RADIUS = RADIUS;
