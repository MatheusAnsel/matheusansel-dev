import { describe, expect, it } from 'vitest';
import { buildAll, buildShape, SHAPE_ORDER, SHAPE_RADIUS } from '@/components/background/shapes';

describe('formas do fundo 3D', () => {
  const N = 900;
  const all = buildAll(N);

  it('todas as formas tem o mesmo numero de pontos (necessario para o morph na GPU)', () => {
    expect(all).toHaveLength(SHAPE_ORDER.length);
    all.forEach((s, i) => expect(s.length, SHAPE_ORDER[i]).toBe(N * 3));
  });

  it('nao ha NaN e tudo cabe na esfera de raio definido', () => {
    all.forEach((s, k) => {
      for (let i = 0; i < N; i++) {
        const d = Math.hypot(s[i * 3], s[i * 3 + 1], s[i * 3 + 2]);
        expect(Number.isFinite(d), SHAPE_ORDER[k]).toBe(true);
        expect(d, SHAPE_ORDER[k]).toBeLessThanOrEqual(SHAPE_RADIUS + 1e-4);
      }
    });
  });

  it('e deterministica: a mesma forma sai igual em toda chamada', () => {
    SHAPE_ORDER.forEach((name) => {
      expect(Array.from(buildShape(name, 200))).toEqual(Array.from(buildShape(name, 200)));
    });
  });

  it('formas diferentes de fato diferem', () => {
    for (let a = 0; a < all.length - 1; a++) {
      expect(Array.from(all[a].slice(0, 60))).not.toEqual(Array.from(all[a + 1].slice(0, 60)));
    }
  });
});
