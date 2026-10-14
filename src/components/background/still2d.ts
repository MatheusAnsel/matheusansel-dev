import { buildAll, buildShape, SHAPE_ORDER } from './shapes';

// Fundo para maquinas sem aceleracao de hardware: os mesmos pontos da cena WebGL, projetados na CPU
// e desenhados num canvas 2D. Ha duas versoes:
//  - createStill2d: um unico quadro da primeira forma (reduzir movimento, ou maquina lenta demais).
//  - createAnimated2d: as formas se transformam conforme o scroll e giram devagar, limitado a ~30
//    quadros por segundo, parado com a aba oculta, e recua sozinho para a versao parada se a
//    maquina nao der conta. A projecao repete a da cena WebGL (scene.ts).

// Mesmo vermelho de --signal em src/index.css (hsl(0 80% 64%)).
const COLOR = '0, 80%, 64%';
const FOV = (45 * Math.PI) / 180;
const CAMERA_Z = 5;
const STILL_COUNT = 700;
const ANIMATED_COUNT = 520;
const BASE_SIZE = 2.6;
const OPACITY = 0.7;
const SHADE_BUCKETS = 4;
const FRAME_MS = 1000 / 30;

export interface ProjectedPoint {
  /** Coordenadas normalizadas (-1 a 1), y para cima. */
  x: number;
  y: number;
  /** Diametro em pixels CSS. */
  size: number;
  /** 0 a 1, mais fraco quanto mais longe da camera. */
  shade: number;
}

const pseudoRandom = (i: number) => ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.5 + 0.5;
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * Projeta os pontos de uma forma como a camera da cena faria. Sem rotacao informada usa a
 * inclinacao fixa do quadro parado.
 */
export function projectShape(shape: Float32Array, aspect: number, rotY = 0.6, rotX = -0.2): ProjectedPoint[] {
  const wide = aspect > 1.15;
  const offsetX = wide ? 1.55 : 0;
  const offsetY = wide ? 0 : 0.6;
  const scale = wide ? 1 : 0.75;
  const [cy, sy, cx, sx] = [Math.cos(rotY), Math.sin(rotY), Math.cos(rotX), Math.sin(rotX)];
  const tan = Math.tan(FOV / 2);

  const out: ProjectedPoint[] = [];
  for (let i = 0; i < shape.length / 3; i++) {
    const px = shape[i * 3] * scale;
    const py = shape[i * 3 + 1] * scale;
    const pz = shape[i * 3 + 2] * scale;
    const x1 = px * cy + pz * sy;
    const z1 = -px * sy + pz * cy;
    const y2 = py * cx - z1 * sx;
    const z2 = py * sx + z1 * cx;
    const depth = CAMERA_Z - z2;
    out.push({
      x: (x1 + offsetX) / (depth * tan * aspect),
      y: (y2 + offsetY) / (depth * tan),
      size: BASE_SIZE * (0.6 + pseudoRandom(i) * 0.9) * (5 / depth),
      shade: Math.min(1, Math.max(0.25, 1.15 - (depth - 3.4) * 0.35)),
    });
  }
  return out;
}

/**
 * Mesma transformacao do shader (scene.ts): cada ponto sai num instante diferente, entao a forma
 * "se desmancha" e se refaz em vez de esticar. `mix` vai de 0 (forma de origem) a 1 (destino).
 */
export function morphPositions(from: Float32Array, to: Float32Array, mix: number, out: Float32Array): Float32Array {
  const n = from.length / 3;
  for (let i = 0; i < n; i++) {
    const r = pseudoRandom(i);
    const t = smoothstep(r * 0.45, 0.55 + r * 0.45, mix);
    const x = from[i * 3] + (to[i * 3] - from[i * 3]) * t;
    const y = from[i * 3 + 1] + (to[i * 3 + 1] - from[i * 3 + 1]) * t;
    const z = from[i * 3 + 2] + (to[i * 3 + 2] - from[i * 3 + 2]) * t;
    const len = Math.hypot(x, y, z) + 0.0001;
    const push = (0.35 * Math.sin(Math.PI * t) * r) / len;
    out[i * 3] = x + x * push;
    out[i * 3 + 1] = y + y * push;
    out[i * 3 + 2] = z + z * push;
  }
  return out;
}

function setup(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

/** Desenha os pontos agrupados por intensidade: um unico fill por grupo em vez de um por ponto. */
function paint(ctx: CanvasRenderingContext2D, width: number, height: number, points: ProjectedPoint[]) {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'lighter';
  for (let b = 0; b < SHADE_BUCKETS; b++) {
    const lo = 0.25 + (b / SHADE_BUCKETS) * 0.75;
    const hi = 0.25 + ((b + 1) / SHADE_BUCKETS) * 0.75;
    ctx.fillStyle = `hsla(${COLOR}, ${(OPACITY * (lo + hi) * 0.5).toFixed(3)})`;
    ctx.beginPath();
    for (const p of points) {
      if (p.shade < lo || (b < SHADE_BUCKETS - 1 && p.shade >= hi)) continue;
      const x = (p.x * 0.5 + 0.5) * width;
      const y = (1 - (p.y * 0.5 + 0.5)) * height;
      ctx.moveTo(x + p.size / 2, y);
      ctx.arc(x, y, p.size / 2, 0, Math.PI * 2);
    }
    ctx.fill();
  }
}

function drawStill(canvas: HTMLCanvasElement): void {
  const s = setup(canvas);
  if (!s) return;
  paint(s.ctx, s.width, s.height, projectShape(buildShape('layers', STILL_COUNT), s.width / Math.max(1, s.height)));
}

/** Desenha o fundo estatico e o refaz ao redimensionar. Devolve a funcao de limpeza. */
export function createStill2d(canvas: HTMLCanvasElement): () => void {
  let raf = 0;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => drawStill(canvas));
  };
  drawStill(canvas);
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', schedule);
  };
}

export interface Animated2dOptions {
  /** Chamado uma vez se a maquina nao aguentar a animacao; o fundo passa a ser o quadro parado. */
  onSlow?: () => void;
}

/**
 * Versao animada para maquinas sem GPU: transformacao de forma no scroll + giro lento.
 * Se os quadros ficarem lentos demais, para de animar e deixa o quadro parado no lugar.
 */
export function createAnimated2d(canvas: HTMLCanvasElement, { onSlow }: Animated2dOptions = {}): () => void {
  const shapes = buildAll(ANIMATED_COUNT);
  const segments = SHAPE_ORDER.length - 1;
  const scratch = new Float32Array(ANIMATED_COUNT * 3);
  let view = setup(canvas);
  if (!view) return () => {};

  const onResize = () => {
    view = setup(canvas);
  };
  window.addEventListener('resize', onResize);

  let raf = 0;
  let running = true;
  let cur = 0;
  let spin = 0;
  let last = performance.now();
  let lastDraw = 0;
  let slowFrames = 0;
  let fellBack = false;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - lastDraw < FRAME_MS - 2) return;
    const elapsed = now - last;
    last = now;
    lastDraw = now;
    const dt = Math.min(0.1, elapsed / 1000);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) * segments;
    cur += (target - cur) * Math.min(1, dt * 4);
    spin += dt * 0.12;

    const i = Math.min(segments - 1, Math.floor(cur));
    const local = cur - i;
    const mix = cur >= segments - 1e-3 ? 1 : smooth(Math.min(1, Math.max(0, (local - 0.2) / 0.6)));
    morphPositions(shapes[i], shapes[i + 1], mix, scratch);

    const started = performance.now();
    const { ctx, width, height } = view!;
    paint(ctx, width, height, projectShape(scratch, width / Math.max(1, height), spin + 0.6, -0.2 + cur * 0.05));
    const cost = performance.now() - started;

    // Se desenhar um quadro ja custa mais que o orcamento por varios quadros seguidos, desiste.
    slowFrames = cost > 24 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames >= 20 && !fellBack) {
      fellBack = true;
      cancelAnimationFrame(raf);
      drawStill(canvas);
      onSlow?.();
    }
  };

  const onVisibility = () => {
    if (fellBack) return;
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  raf = requestAnimationFrame(frame);

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
