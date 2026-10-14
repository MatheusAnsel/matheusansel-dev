import { buildShape } from './shapes';

// Versao do fundo para maquinas sem aceleracao de hardware: os mesmos pontos da forma inicial,
// projetados na CPU e desenhados UMA vez num canvas 2D. Nao ha loop de animacao: so redesenha
// quando a janela muda de tamanho. A projecao repete a da cena WebGL (scene.ts).

// Mesmo vermelho de --signal em src/index.css (hsl(0 80% 64%)).
const COLOR = '0, 80%, 64%';
const FOV = (45 * Math.PI) / 180;
const CAMERA_Z = 5;
const POINT_COUNT = 700;
const BASE_SIZE = 2.6;
const OPACITY = 0.7;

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

/** Projeta os pontos de uma forma como a camera da cena faria (inclinacao fixa, sem rotacao). */
export function projectShape(shape: Float32Array, aspect: number): ProjectedPoint[] {
  const wide = aspect > 1.15;
  const offsetX = wide ? 1.55 : 0;
  const offsetY = wide ? 0 : 0.6;
  const scale = wide ? 1 : 0.75;
  const rotY = 0.6;
  const rotX = -0.2;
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

function draw(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'lighter';

  const points = projectShape(buildShape('layers', POINT_COUNT), width / Math.max(1, height));
  for (const p of points) {
    ctx.fillStyle = `hsla(${COLOR}, ${(OPACITY * p.shade).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc((p.x * 0.5 + 0.5) * width, (1 - (p.y * 0.5 + 0.5)) * height, p.size / 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Desenha o fundo estatico e o refaz ao redimensionar. Devolve a funcao de limpeza. */
export function createStill2d(canvas: HTMLCanvasElement): () => void {
  let raf = 0;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => draw(canvas));
  };
  draw(canvas);
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', schedule);
  };
}
