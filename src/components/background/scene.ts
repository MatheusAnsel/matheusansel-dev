import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, PerspectiveCamera, Points, Scene,
  ShaderMaterial, WebGLRenderer,
} from 'three';
import { buildAll, SHAPE_ORDER } from './shapes';

// Mesmo vermelho de --signal em src/index.css (hsl(0 80% 64%)). Se mudar la, mude aqui.
const SIGNAL = { h: 0, s: 0.8, l: 0.64 };

const VERT = /* glsl */ `
  attribute vec3 aTo;
  attribute float aRand;
  uniform float uMix;
  uniform float uSize;
  uniform float uPx;
  varying float vShade;
  void main() {
    // Cada ponto sai num instante diferente: a forma "se desmancha" e se refaz, em vez de esticar.
    float t = smoothstep(aRand * 0.45, 0.55 + aRand * 0.45, uMix);
    vec3 p = mix(position, aTo, t);
    p += normalize(p + 0.0001) * 0.35 * sin(3.14159 * t) * aRand;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPx * (0.6 + aRand * 0.9) * (5.0 / -mv.z);
    vShade = clamp(1.15 - (-mv.z - 3.4) * 0.35, 0.25, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vShade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(uColor, a * uOpacity * vShade);
  }
`;

const smooth = (x: number) => x * x * (3 - 2 * x);

export interface SceneOptions {
  /** Menos pontos e DPR menor em telas pequenas. */
  mobile: boolean;
  /**
   * Modo parado (prefers-reduced-motion): desenha UM quadro da primeira forma e so redesenha ao
   * redimensionar. Sem loop de animacao, sem transformacao no scroll, sem rotacao, sem cursor.
   */
  still?: boolean;
  /**
   * Chamado uma vez se os primeiros quadros forem lentos (menos de ~25 quadros por segundo),
   * o que acontece em maquinas sem aceleracao de hardware que o navegador nao denunciou.
   */
  onSlow?: () => void;
}

/**
 * Fundo 3D: uma unica nuvem de pontos que se transforma de uma forma de tecnologia para a
 * proxima conforme o scroll (camadas, banco de dados, rede, escudo, pipeline, helice).
 * A transformacao roda toda na GPU (shader); o JS so atualiza um numero por frame.
 * Devolve a funcao de limpeza.
 */
export function createScene(canvas: HTMLCanvasElement, { mobile, still = false, onSlow }: SceneOptions): () => void {
  const count = mobile ? 900 : 2600;
  const shapes = buildAll(count);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 5;

  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) rand[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1 * 0.5 + 0.5;

  const geometry = new BufferGeometry();
  const from = new BufferAttribute(shapes[0].slice(), 3);
  const to = new BufferAttribute(shapes[1].slice(), 3);
  geometry.setAttribute('position', from);
  geometry.setAttribute('aTo', to);
  geometry.setAttribute('aRand', new BufferAttribute(rand, 1));

  const color = new Color().setHSL(SIGNAL.h, SIGNAL.s, SIGNAL.l);
  const material = new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uMix: { value: 0 },
      uSize: { value: mobile ? 2.2 : 2.6 },
      uPx: { value: renderer.getPixelRatio() },
      uColor: { value: color },
      uOpacity: { value: mobile ? 0.55 : 0.7 },
    },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  let width = 0;
  let height = 0;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
    // Em telas largas a forma fica a direita, longe do texto; em telas estreitas, centralizada.
    const wide = camera.aspect > 1.15;
    points.position.set(wide ? 1.55 : 0, wide ? 0 : 0.6, 0);
    points.scale.setScalar(wide ? 1 : 0.75);
    if (still) renderer.render(scene, camera);
  };
  if (still) points.rotation.set(-0.2, 0.6, 0);
  resize();
  window.addEventListener('resize', resize);

  if (still) {
    return () => {
      window.removeEventListener('resize', resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }

  // Pointer (so mouse): inclinacao sutil da forma.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (fine) window.addEventListener('pointermove', onMove, { passive: true });

  const segments = SHAPE_ORDER.length - 1;
  let segment = 0;
  let cur = 0; // progresso suavizado (0 a segments)
  let last = performance.now();
  let spin = 0;
  let raf = 0;
  let running = true;

  // Teste de desempenho: ignora os primeiros quadros (compilacao do shader) e mede os seguintes.
  const WARMUP_FRAMES = 12;
  const PROBE_FRAMES = 40;
  const SLOW_MS = 40;
  let probeSeen = 0;
  let probeSum = 0;
  let probeCount = 0;
  let probing = Boolean(onSlow);

  const loadSegment = (i: number) => {
    segment = i;
    (from.array as Float32Array).set(shapes[i]);
    (to.array as Float32Array).set(shapes[i + 1]);
    from.needsUpdate = true;
    to.needsUpdate = true;
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const elapsed = now - last;
    const dt = Math.min(0.05, elapsed / 1000);
    last = now;

    if (probing && elapsed < 500) {
      probeSeen += 1;
      if (probeSeen > WARMUP_FRAMES) {
        probeSum += elapsed;
        probeCount += 1;
        if (probeCount >= PROBE_FRAMES) {
          probing = false;
          if (probeSum / probeCount > SLOW_MS) {
            onSlow?.();
            return;
          }
        }
      }
    }

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) * segments;
    cur += (target - cur) * Math.min(1, dt * 4);

    const i = Math.min(segments - 1, Math.floor(cur));
    if (i !== segment) loadSegment(i);
    const local = cur - i;
    // Cada forma "descansa" um pouco antes e depois da transformacao, para dar tempo de ler.
    const mix = smooth(Math.min(1, Math.max(0, (local - 0.2) / 0.6)));
    material.uniforms.uMix.value = cur >= segments - 1e-3 ? 1 : mix;

    spin += dt * 0.12;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
    points.rotation.y = spin + pointer.x * 0.35;
    points.rotation.x = -0.2 + pointer.y * 0.18 + cur * 0.05;

    renderer.render(scene, camera);
  };

  const onVisibility = () => {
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
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('visibilitychange', onVisibility);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
