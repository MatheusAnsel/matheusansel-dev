import { afterEach, describe, expect, it, vi } from 'vitest';
import { currentTier, isSoftwareRendering, perfOverride, setTier, subscribeTier } from '@/lib/perf';
import { projectShape } from '@/components/background/still2d';
import { buildShape } from '@/components/background/shapes';

/** Documento de mentira cujo canvas devolve o contexto WebGL indicado (ou nenhum). */
function fakeDoc(gl: unknown) {
  return { createElement: () => ({ getContext: () => gl }) } as unknown as Document;
}

function fakeGl(renderer: string) {
  const loseContext = vi.fn();
  return {
    gl: {
      getExtension: (name: string) =>
        name === 'WEBGL_debug_renderer_info' ? { UNMASKED_RENDERER_WEBGL: 1 } : name === 'WEBGL_lose_context' ? { loseContext } : null,
      getParameter: () => renderer,
    },
    loseContext,
  };
}

afterEach(() => {
  delete document.documentElement.dataset.perf;
});

describe('modo leve (sem aceleracao de hardware)', () => {
  it('sem contexto WebGL acelerado conta como renderizacao por software', () => {
    expect(isSoftwareRendering(fakeDoc(null))).toBe(true);
  });

  it('reconhece renderizadores por software mesmo quando o contexto abre', () => {
    ['Google SwiftShader', 'llvmpipe (LLVM 15.0.7)', 'Microsoft Basic Render Driver'].forEach((name) => {
      expect(isSoftwareRendering(fakeDoc(fakeGl(name).gl)), name).toBe(true);
    });
  });

  it('GPU de verdade nao ativa o modo leve e o contexto de teste e liberado', () => {
    const { gl, loseContext } = fakeGl('ANGLE (NVIDIA, NVIDIA GeForce GTX 1650 Direct3D11)');
    expect(isSoftwareRendering(fakeDoc(gl))).toBe(false);
    expect(loseContext).toHaveBeenCalled();
  });

  it('erro ao criar o canvas conta como sem aceleracao', () => {
    const doc = { createElement: () => { throw new Error('x'); } } as unknown as Document;
    expect(isSoftwareRendering(doc)).toBe(true);
  });

  it('?perf=lite e ?perf=full forcam o modo; qualquer outro valor e ignorado', () => {
    expect(perfOverride('?perf=lite')).toBe('lite');
    expect(perfOverride('?perf=full')).toBe('full');
    expect(perfOverride('?perf=outro')).toBeNull();
    expect(perfOverride('')).toBeNull();
  });

  it('setTier marca o documento e avisa quem esta ouvindo, uma vez por mudanca', () => {
    const listener = vi.fn();
    const off = subscribeTier(listener);
    expect(currentTier()).toBe('full');
    setTier('lite');
    setTier('lite');
    expect(currentTier()).toBe('lite');
    expect(document.documentElement.dataset.perf).toBe('lite');
    expect(listener).toHaveBeenCalledTimes(1);
    off();
  });
});

describe('fundo 2D estatico', () => {
  const shape = buildShape('layers', 400);

  it('projeta todos os pontos com valores finitos', () => {
    const pts = projectShape(shape, 16 / 9);
    expect(pts).toHaveLength(400);
    pts.forEach((p) => {
      [p.x, p.y, p.size, p.shade].forEach((v) => expect(Number.isFinite(v)).toBe(true));
      expect(p.shade).toBeGreaterThanOrEqual(0.25);
      expect(p.shade).toBeLessThanOrEqual(1);
    });
  });

  it('em tela larga a forma fica a direita; em tela estreita, centralizada', () => {
    const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
    expect(mean(projectShape(shape, 16 / 9).map((p) => p.x))).toBeGreaterThan(0.2);
    expect(Math.abs(mean(projectShape(shape, 0.5).map((p) => p.x)))).toBeLessThan(0.2);
  });
});
